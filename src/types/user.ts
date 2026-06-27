// Shape returned by https://jsonplaceholder.typicode.com/users
// Nested objects are optional on the way in because our "new user" form
// only collects a flat subset of these fields.

export interface Geo {
  lat: string;
  lng: string;
}

export interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo?: Geo;
}

export interface Company {
  name: string;
  catchPhrase?: string;
  bs?: string;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website?: string;
  address?: Address;
  company?: Company;
}

// Fields the create/edit form actually edits. Address/company are kept
// flat here (just the bits a person would reasonably fill in) and
// re-assembled into the full shape before the request goes out.
export interface UserFormValues {
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  street: string;
  city: string;
  companyName: string;
}

export const emptyFormValues: UserFormValues = {
  name: "",
  username: "",
  email: "",
  phone: "",
  website: "",
  street: "",
  city: "",
  companyName: "",
};

export function userToFormValues(user: User): UserFormValues {
  return {
    name: user.name ?? "",
    username: user.username ?? "",
    email: user.email ?? "",
    phone: user.phone ?? "",
    website: user.website ?? "",
    street: user.address?.street ?? "",
    city: user.address?.city ?? "",
    companyName: user.company?.name ?? "",
  };
}
