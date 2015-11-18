'use strict';
class TraceabilityController {
	constructor() {
		this.name = 'traceability';

		this.onclickShowHeader = (selecteditems) => {
			console.log('Show Header Onclick');
			location.href = '#showheader';
		};
		this.onclickIpInsp = (selecteditems) => {
			console.log('Ip Inspection Onclick');
			location.href = '#ipinspection';
		};
	}
}


export default TraceabilityController;
