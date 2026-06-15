export interface DBState {
  registeredUsers: any[];
  gigs: any[];
  products: any[];
  bulkGroups: any[];
  mentors: any[];
  grants: any[];
  activeDeliveries: any[];
  bookedMentors: any[];
}

export async function loadDatabase(): Promise<DBState | null> {
  try {
    const res = await fetch("/api/db");
    if (!res.ok) {
      throw new Error(`Load state failed: ${res.statusText}`);
    }
    return await res.json();
  } catch (error) {
    console.error("Failed to load records from backend database:", error);
    return null;
  }
}

export async function saveDatabase(nextState: Partial<DBState>): Promise<DBState | null> {
  try {
    const res = await fetch("/api/db", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(nextState),
    });
    if (!res.ok) {
      throw new Error(`Save state failed: ${res.statusText}`);
    }
    return await res.json();
  } catch (error) {
    console.error("Failed to persist records to backend database:", error);
    return null;
  }
}
