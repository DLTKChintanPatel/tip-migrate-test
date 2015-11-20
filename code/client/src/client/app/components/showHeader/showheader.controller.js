'use strict';
class ShowheaderController {
	constructor() {
		this.name = 'showheader';

		this.onclickTrace = (selecteditems) => {
			console.log('Traceability Onclick');
			location.href = '#traceability';
		};
		this.onclickIpInsp = (selecteditems) => {
			console.log('IpInspection Onclick');
			location.href = '#ipinspectiondetail';
		};
	}
}


export default ShowheaderController;
