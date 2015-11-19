'use strict';
class TraceabilityController {
        constructor() {
                this.name = 'traceability';
                this.currentPage = 0;
                this.pageSize = 10;

                this.serialNumberList = [
                        {
                                SerialNumber: '123045678911243123'
                        },
                        {
                                SerialNumber: '123045678911243124'
                        },
                        {
                                SerialNumber: '123045678911243125'
                        },
                        {
                                SerialNumber: '123045678911243126'
                        },
                        {
                                SerialNumber: '123045678911243127'
                        },
                        {
                                SerialNumber: '123045678911243128'
                        },
                        {
                                SerialNumber: '123045678911243129'
                        },
                        {
                                SerialNumber: '123045678911243130'
                        },
                        {
                                SerialNumber: '123045678911243131'
                        },
                        {
                                SerialNumber: '123045678911243132'
                        },
                        {
                                SerialNumber: '123045678911243133'
                        },
                        {
                                SerialNumber: '123045678911243134'
                        },
                        {
                                SerialNumber: '123045678911243135'
                        },
                        {
                                SerialNumber: '123045678911243136'
                        },
                        {
                                SerialNumber: '123045678911243137'
                        },
                        {
                                SerialNumber: '123045678911243138'
                        },
                        {
                                SerialNumber: '123045678911243139'
                        },
                        {
                                SerialNumber: '123045678911243140'
                        },
                        {
                                SerialNumber: '123045678911243141'
                        },
                        {
                                SerialNumber: '123045678911243142'
                        },
                        {
                                SerialNumber: '123045678911243143'
                        },
                        {
                                SerialNumber: '123045678911243144'
                        },
                        {
                                SerialNumber: '123045678911244145'
                        },
                        {
                                SerialNumber: '123045678911244146'
                        },
                        {
                                SerialNumber: '123045678911244147'
                        },
                        {
                                SerialNumber: '123045678911244148'
                        },
                        {
                                SerialNumber: '123045678911244149'
                        },
                        {
                                SerialNumber: '123045678911244150'
                        },
                        {
                                SerialNumber: '123045678911244151'
                        },
                        {
                                SerialNumber: '123045678911244152'
                        },
                        {
                                SerialNumber: '123045678911244153'
                        },
                        {
                                SerialNumber: '123045678911244154'
                        }
                ];

               

           
        }// end of constructor
         numberOfPages () {
                        console.log('number of pages called');
                        return Math.ceil(this.serialNumberList.length / this.pageSize);
                }

               
                
                onclickShowHeader (selecteditems) {
                        console.log('Show Header Onclick');
                        location.href = '#showheader';
                }
                onclickIpInsp (selecteditems) {
                        console.log('Ip Inspection Onclick');
                        location.href = '#ipinspection';
                }
}


export default TraceabilityController;
