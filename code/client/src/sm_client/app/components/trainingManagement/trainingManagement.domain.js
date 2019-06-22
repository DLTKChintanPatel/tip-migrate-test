'use strict';
import $log from 'hlog';

const TM = new WeakMap();
class TrainingManagementDomain {
    constructor () {
        TM.set( this, {} );
    }

    dumpToLog () {
        /*
        angular.forEach(this.getTcData(), (value,key) => {
            $log.info('ipDomain [',key,'] [',value,']');
        });
        */
        $log.info( 'ncDomain ', NC.get( this ) );
    }

    clear () {
        TM.set( this, {} );
    }

    static factory () {
        return new TrainingManagementDomain();
    }
}

export default TrainingManagementDomain;