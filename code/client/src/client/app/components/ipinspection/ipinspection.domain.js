/**
 * Created by cmorton on 12/14/15.
 */
'use strict';

const IP = new WeakMap();
class IpInspectionDomain {
    constructor(){
        IP.set(this,{});
    }

    /* MUST BE JSON/OBJECT */
    addIpData(ipData){
        IP.set(this,angular.merge(IP.get(this),ipData));
    }

    getIpData(){
        return IP.get(this);
    }

    get factoryCode(){
        return this.getIpData()['factoryCode'];
    }

    get ipsn(){
        return this.getIpData()['ipsn'];
    }

    get ipsnStatus(){
        return this.getIpData()['ipsnStatus'];
    }

    get lotQty(){
        return this.getIpData()['lotQty'];
    }

    get partNumber(){
        return this.getIpData()['partNumber'];
    }

    get partDescription(){
        return this.getIpData()['partDesc'];
    }

    get stepOrder(){
        return this.getIpData()['stepOrder'];
    }

    get operationCode(){
        return this.getIpData()['operationCode'];
    }

    get commRefNumber(){
        return this.getIpData()['commRefNum'];
    }

    get partCriticalityCode(){
        return this.getIpData()['partCriticalityCode'];
    }

    get location(){
        return this.getIpData()['location'];
    }

    get warehouse(){
        return this.getIpData()['warehouse'];
    }

    get programCode(){
        return this.getIpData()['programCode'];
    }

    get workOrder(){
        return this.getIpData()['workOrder'];
    }

    get hostOrderNumber(){
        return this.getIpData()['hostOrderNumber'];
    }

    get drawingRev(){
        return this.getIpData()['drawingRev'];
    }

    get typeCode(){
        return this.getIpData()['typeCode'];
    }

    get dateInspected(){
        return this.getIpData()['dateInsp'];
    }

    get dateInspectedAsDate(){
        return new Date(this.dateInspected);
    }

    get startedBy(){
        return this.getIpData()['startedBy'];
    }

    get factoryCode(){
        return this.getIpData()['factoryCode'];
    }

    get reinspect(){
        return this.getIpData()['reinspect'];
    }

    isIpClosed(){
        return angular.isEqual(this.ipsnStatus,'C');
    }

    static factory () {
        return new IpInspectionDomain();
    }
}

export default IpInspectionDomain;
