// LINT_TAG 5679B170169B3333978E246D1407E1FCF95436A0F3996780965F21B48BA1BBC2
const WD = new WeakMap();
class acWorkDayDomain{
    constructor(){
        WD.set( this, {} );
        this.active = true;
        this.queryData = {};
        this.viewOnly = false;
        this.recordEdited = false;
        this.currentSelectedRecord = null;
    }

    getGridData() {
        if (this.acwdGridData) {
            return this.acwdGridData;
        }
        return [];
    }

    setGridData(val) {
        this.acwdGridData = val;
    }

    dumpToLog () {
        $log.info( 'acWorkDayDomain', WD.get( this ) );
    }

    static factory() {
        return new acWorkDayDomain();
    }
}

export default acWorkDayDomain;