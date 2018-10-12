// LINT_TAG D3BC9674704F180DE72CE6D96E69B58FC74F60F863813769CE0BB20D75300C34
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