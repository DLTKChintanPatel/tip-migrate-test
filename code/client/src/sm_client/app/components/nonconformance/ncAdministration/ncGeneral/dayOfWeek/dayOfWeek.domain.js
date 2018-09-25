// LINT_TAG DF4C2DCCB0DED3D3D83B339E4A4C4601C259B99A1FBE68963FDDC18364416B47
'use strict';
import $log from 'hlog';
// import Enums from '../../../../common/enums';

const AP = new WeakMap();
class dayOfWeekDomain{
    constructor(){
        AP.set( this, {} );
    }
    
    
    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'dayOfWeekDomain ', AP.get( this ) );
    }

    static factory() {
        return new dayOfWeekDomain();
    }
}

export default dayOfWeekDomain;