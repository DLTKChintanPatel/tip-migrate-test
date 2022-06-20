import { Component, Input } from '@angular/core';

@Component({
  selector: 'tip-code-maintenance',
  templateUrl: './genericCodeMaintenance.html'
})
export class GenericCodeMaintenanceComponent{
	@Input() lang: any;
	@Input() title: string;

	constructor() {
    }
}
