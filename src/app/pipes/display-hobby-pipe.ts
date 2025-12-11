import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'noHobby',
  standalone:true
})
export class DisplayHobbyPipe implements PipeTransform {

  transform(value: string, hasHobby: boolean): string {
    if (!hasHobby || !value || value.trim() === '') {
      return 'No hobby';
    }
    return value;
  }

}
