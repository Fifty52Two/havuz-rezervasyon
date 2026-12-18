// Kuralların onayı şimdilik bu tarayıcıda, kullanıcıya özel anahtarla tutulur.
// TODO(backend): profiles.rules_accepted_at + RPC ile sunucuda tutulmalı; o zaman başka cihazda tekrar sorulmaz.
export function acceptanceKey(userId: string): string {
  return `havuz-kurallar-onay:${userId}`;
}

export function readAcceptance(userId: string): string | null {
  try {
    return localStorage.getItem(acceptanceKey(userId));
  } catch {
    return null;
  }
}

export function saveAcceptance(userId: string): void {
  try {
    localStorage.setItem(acceptanceKey(userId), new Date().toISOString());
  } catch {
    // Depolama kapalıysa (gizli pencere vb.) pencere bir sonraki girişte yine sorulur.
  }
}
