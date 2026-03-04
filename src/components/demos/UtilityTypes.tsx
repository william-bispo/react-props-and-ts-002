/**
 * CONCEPT: TypeScript Utility Types in Props
 * Utility types transform existing types into new one.
 * Partial, Required, Pick, Omit, Record, and ReturnType are the most
 * commonly used when designing component prop types.
 */

// ─── Base type ────────────────────────────────────────────────────────────────

interface User {
  id: string;
  name: string;
  email: string;
  password: string; // sensitive - should not appear in props!
  role: 'admin' | 'user' | 'guest';
  createdAt: string;
  bio?: string;
}

// ─── Derived types via utility types ─────────────────────────────────────────

// Omit<T, Keys> - removes fields from T
type PublicUser = Omit<User, 'password'>;

// Pick<T, Keys> - keeps only specific fields
type UserPreview = Pick<User, 'id' | 'name' | 'role'>;

// Partial<T> - makes every field optional.
type UserFormValues = Partial<User>;

// Record<Keys, Value> - maps a union to a type
type RoleLabels = Record<User['role'], string>;
