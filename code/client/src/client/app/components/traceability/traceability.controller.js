'use strict';
class TraceabilityController {
	constructor() {
		this.name = 'traceability';
		
		this.serialNumberList = [
                {
                    SerialNumber: 11243123,
                },
                {
                    SerialNumber: 11243124,
                },
                {
                    SerialNumber: 11243125,
                },
                {
                    SerialNumber: 11243126,
                },
                {
                    SerialNumber: 11243127,
                },
                {
                    SerialNumber: 11243128,
                },
                {
                    SerialNumber: 11243129,
                },
                {
                    SerialNumber: 11243130,
                },
                {
                    SerialNumber: 11243131,
                },
                {
                    SerialNumber: 11243132,
                },
                {
                    SerialNumber: 11243133,
                },
                {
                    SerialNumber: 11243134,
                },
                {
                    SerialNumber: 11243135,
                },
                {
                    SerialNumber: 11243136,
                },
                {
                    SerialNumber: 11243137,
                },
                {
                    SerialNumber: 11243138,
                },
                {
                    SerialNumber: 11243139,
                },
                {
                    SerialNumber: 11243140,
                },
                {
                    SerialNumber: 11243141,
                },
                {
                    SerialNumber: 11243142,
                },
                {
                    SerialNumber: 11243143,
                },
                {
                    SerialNumber: 11243144,
                },
                {
                    SerialNumber: 11244145,
                }
            ];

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
