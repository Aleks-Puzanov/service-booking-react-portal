import type { BookingRecord, WebhookLogEntry } from '../types/clinic';

export interface WebhookConfig {
  url: string;
  simulationMode: boolean;
}

const DEFAULT_WEBHOOK_URL = 'https://hooks.medcore-demo.invalid/v1/bookings';

export function getDefaultWebhookConfig(): WebhookConfig {
  return {
    url: DEFAULT_WEBHOOK_URL,
    simulationMode: true,
  };
}

export async function dispatchBookingWebhook(
  config: WebhookConfig,
  event: 'booking.created' | 'booking.status_updated' | 'webhook.test_ping',
  payload: Record<string, unknown>
): Promise<WebhookLogEntry> {
  const id = `wh_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  const targetUrl = config.url.trim() || DEFAULT_WEBHOOK_URL;
  const body = {
    event,
    sent_at: new Date().toISOString(),
    source: 'medcore-service-booking-portal',
    data: payload,
  };

  if (config.simulationMode) {
    const latencyMs = 95 + Math.round(Math.random() * 120);
    await new Promise((resolve) => setTimeout(resolve, latencyMs));
    return {
      id,
      timestamp: new Date().toISOString(),
      url: targetUrl,
      simulated: true,
      status: 'ok',
      httpCode: 200,
      latencyMs,
      event,
      payloadSummary: JSON.stringify(body),
    };
  }

  const start = performance.now();
  try {
    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const latencyMs = Math.round(performance.now() - start);
    return {
      id,
      timestamp: new Date().toISOString(),
      url: targetUrl,
      simulated: false,
      status: response.ok ? 'ok' : 'error',
      httpCode: response.status,
      latencyMs,
      event,
      payloadSummary: JSON.stringify(body),
    };
  } catch (err) {
    const latencyMs = Math.round(performance.now() - start);
    return {
      id,
      timestamp: new Date().toISOString(),
      url: targetUrl,
      simulated: false,
      status: 'error',
      httpCode: 0,
      latencyMs,
      event,
      payloadSummary:
        err instanceof Error
          ? `${err.message} (Verify CORS on destination endpoint)`
          : 'Network error',
    };
  }
}

export function formatBookingForWebhook(booking: BookingRecord): Record<string, unknown> {
  return {
    booking_id: booking.id,
    patient_name: booking.patientName,
    phone: booking.phone,
    email: booking.email,
    specialist: booking.specialistName,
    services: booking.serviceNames,
    appointment_date: booking.date,
    time_slot: booking.timeSlot,
    total_usd: booking.totalUsd,
    discount_percent: booking.discountPercent,
    status: booking.status,
  };
}
