/**
 * Created by cmorton on 12/14/15.
 */
'use strict';
import $log from '../../../hiram-logger.js';

const IP = new WeakMap();
class IpInspectionDomain {
    constructor(){
        IP.set(this,{});

        //this.dateInspectedAsDate = null;
    }

    /* MUST BE JSON/OBJECT */
    addIpData(ipData){
        IP.set(this,angular.merge(IP.get(this),ipData));

        if(this.dateInspected){
            $log.info('dateINspected set on ipDomain');
            //this.dateInspectedAsDate = new Date(this.dateInspected);
        }

        this.dumpToLog();
    }

    getIpData(){
        return IP.get(this);
    }

    get ipsn(){
        return this.getIpData()['ipsn'];
    }

    get inspStatus(){
        return this.getIpData()['inspStatus'];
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
    
    get subStepOrder(){
        return this.getIpData()['subStepOrder'];
    }

    get operationCode(){
        return this.getIpData()['operation'];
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
        return this.getIpData()['orderNum'];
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

    get startedBy(){
        return this.getIpData()['startedBy'];
    }

    get factoryCode(){
        return this.getIpData()['factoryCode'];
    }

    get reinspect(){
        return this.getIpData()['reinspect'];
    }

    get qtyMrb(){
        return this.getIpData()['qtyMrb'];
    }

    set qtyMrb(qty){
        this.getIpData()['qtyMrb'] = qty;    
    }

    get qtyAccepted(){
        return this.getIpData()['qtyAccepted'];
    }
    
    set qtyAcccepted(qty){
        this.getIpData()['qtyAccepted'] = qty;    
    }
    
    get openQty(){
        return this.lotQty - (this.qtyAccepted + this.qtyMrb);
    }

    get serialList(){
        return this.getIpData()['serialList'];
    }
    
    get ipType(){
        return this.getIpData()['ipType'];
    }

    get fromState() {
        return this.getIpData().fromState;
    }

    get readOnly() {
        return this.getIpData().readOnly;
    }

    isIpClosed(){
        return this.inspStatus == 'C';
        //return angular.Equals(this.inspStatus,'C');
    }

    dumpToLog(){
        /*
        angular.forEach(this.getIpData(), (value,key) => {
            $log.info('ipDomain [',key,'] [',value,']');
        });
        */
        $log.info('ipDomain ',IP.get(this));
    }
    
    clearIPdata(){
        IP.set(this,{});  
        $log.info('Clearing IP Domain data.');
    }
    
    static factory () {
        return new IpInspectionDomain();
    }
}

export default IpInspectionDomain;
