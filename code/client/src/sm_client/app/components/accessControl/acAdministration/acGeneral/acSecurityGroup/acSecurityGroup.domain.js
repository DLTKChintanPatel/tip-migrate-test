// LINT_TAG ECF2151FD000D390F136C33909676176A6F90CBB26019C8D74873D0D4E5DDECE
'use strict';
const AP = new WeakMap();
class acSecurityGroupDomain{
    constructor(){
        AP.set( this, {} );
    }

    clear () {
        AP.set( this, {} );
        
    }

    dumpToLog () {
        $log.info( 'acSecurityGroupDomain ', AP.get( this ) );
    }

    static factory() {
        return new acSecurityGroupDomain();
    }
}

export default acSecurityGroupDomain;