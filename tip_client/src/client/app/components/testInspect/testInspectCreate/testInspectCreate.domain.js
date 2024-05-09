
import $log from '../../../../hiram-logger.js';

const TIC = new WeakMap();

class TestInspectCreateDomain {
    constructor() {
        TIC.set(this, {});
    }
    clearData() {
        TIC.set(this, {});
        //this.setTiCreateObj(null);
    }
    addData(tiData) {
        TIC.set(this, angular.merge(TIC.get(this), tiData));
        this.dumpToLog();
    }
    getData() {
        return TIC.get(this);
    }

/* 
SnSetup snSetup;
GOperation operation;
GOperationCustomPopup operationCustomPopup;
GWorkOrders gWorkOrders;
String itemMasterPartRev;
List<GDefectCodes> defectCodeList;
List<StandardRemarkDTO> standardRemarksList;
List<SpecInstructionsDTO> specialInstructions;
String specialInstructionText;
Long attachmentGrp;
Long attachmentGrpViewable;
byte[] attachment;
String snSpecialInstructionText;
List<GSkillsToEmp> skillsToEmpList
User Entered Data:
isFailChain
selectedSerials- array of strings
isPass
isSingleOrMultipleDefect
isReinspection
resultRemarks
resultAttachmentGrp
toolUsage – array of { toolNum:, toolNumDesc: }
inspectionQty
inspectionPartRev
customPopup -object of {field1:, field2:, etc.}
testInspectionPopup – object of {chamber, station, temp, testSet, channel, voltage, system, cycle, vib, notes}
component - array {defectCode, defectQty, ncRequired, failChainRequired, partNumber, serialNumber, refDesignator, dateCode, heatCode, lotCode, traceCode, supplier, siteCode, operatorResposible}
supplierSiteCodes – array.
defectCode 
*/
    get tiCreateObj() {
        let val = this.getData()['tiCreateObj'];
        if (!val) {
            this.addData({ tiCreateObj: null });
            val = this.getData()['tiCreateObj'];
        }
        return val;
    }
    setTiCreateObj(dto) {
        this.addData({ tiCreateObj: null });
        this.addData({ tiCreateObj: dto });
        $log.info('ticDomain::tiCreateObj', dto);
    }

    dumpToLog() {
        $log.info('testInspectCreate', TIC.get(this));
    }
    static factory () {
        return new TestInspectCreateDomain();
    }
}

export default TestInspectCreateDomain;
