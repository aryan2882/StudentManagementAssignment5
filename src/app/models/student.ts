export interface Student {
  id: number;
  name: string;
  class: '6' | '7' | '8' | '9';
  gender: 'Male' | 'Female';
  hasHobby: boolean;
  hobby?: string;
  favouriteSubject?: string;
}
