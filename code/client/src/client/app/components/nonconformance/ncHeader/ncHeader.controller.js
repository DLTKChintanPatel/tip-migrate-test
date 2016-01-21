//•    This is a view only screen.
//•    Also Launches NC Assign Serial Numbers Screen (“Serial Number” button) and Workflow Screens (“Workflow” button).
//•    Nonconformance Button returns the user to the screen it was launched from (need bread crumb from NC Create or NC Closure)
//•    Fields
//o    NC Number – String
//o    Nonconforming – Decimal
//o    NC Status – String
//o    Assigned To (next to Reassign button) – String
//o    Summary – String
//o    Author – String
//o    Date Create – Date
//o    Lot Quantity – Decimal
//o    Inspected Quantity = Decimal
//o    Nonconforming Quantity – Decimal
//o    Part Number – String
//o    Description – String
//o    Step Order – Integer
//o    Operation Code – String
//o    Sub Step Order – Integer
//o    Commodity Code – String
//o    Part Criticality Code – String
//o    Location Code – String
//o    Work Order – String
//o    Host Order Number – Integer   Remove if present.
//o    Drawing Revision – String
//o    Factory Code – String
//o    Warehouse – String  Remove if present.
//o    Program Code – String

//Field bindings
//Bound to the data returned on the NC Create or NC Close screen.

//        Nonconforming = ncQtyNc
//        NC Status = ncStatus
//        Summary = ncSummary
//        Author = ncInspector
//        Date Created = ncDateCreat
//        Quantity = ncLotQty
//        Inspected Quantity = ncQtyInsp
//        Nonconforming Quantity = ncQtyNc
//        Part Number = ncPn
//        Description = ncPnDesc
//        Step Order = stepOrder
//        Operation Code = operationCode
//        Part Criticality Code = ncPartCriticality
//        Location Code = ncLocation
//        Work Order = workOrder
//        Host Order Number = TBD
//        Factory Code = ncFactoryCode
//        Warehouse = TBD
//        Program Code = ncProgramcode


'use strict';
import $log from 'hlog';
import NonConformanceController from '../nonconformance.controller';

class NcHeaderController extends NonConformanceController {
    constructor(dataService, $state, $q, $stateParams) {
        super('ncHeader', dataService, $state, $q);
        this.name = 'ncHeader';
        this.$state = $state;
        this.$stateParams = $stateParams;

        this.nonconformCloseResponseDto = $state.params && $state.params.nonconformCloseResponseDto || null;
        this.ncCreateObj = $state.params && $state.params.ncCreateObj || null;
        $log.info('ncHeader params:', [this.nonconformCloseResponseDto, this.ncCreateObj]);

        this.fromNcClosure = this.$state.previousState.name === 'app.nonconformance.ncclosure';
        this.fromNcCreate = this.$state.previousState.name === 'app.nonconformance.nccreate';
        this.data = this.fromNcClosure ?
            this.nonconformCloseResponseDto.data :
            this.fromNcCreate ?
            this.ncCreateObj.data :
            null;

        //Nonconforming = ncQtyNc
        this.ncQtyNc = null;
            //= data.ncQtyNc;
        //NC Status = ncStatus
        this.ncStatus = null;
            //data.ncStatus;
        //Summary = ncSummary
        //Author = ncInspector
        //Date Created = ncDateCreat
        //Quantity = ncLotQty
        //Inspected Quantity = ncQtyInsp
        //Nonconforming Quantity = ncQtyNc
        //Part Number = ncPn
        //Description = ncPnDesc
        //Step Order = stepOrder
        //Operation Code = operationCode
        //Part Criticality Code = ncPartCriticality
        //Location Code = ncLocation
        //Work Order = workOrder
        //Factory Code = ncFactoryCode
        //Program Code = ncProgramcode


        //allowDocumentCreation: "T"
        //allowEditKeyTaskData: "T"
        //allowProcWcl: "T"
        //alwReassign: "T"
        //businessUnit: "ORA"
        //dateModified: "2016-01-19"
        //escsn: 1
        //highestLetter: "A1"
        //lastEscLoginid: null
        //message: null
        //modLInkSN: null
        //modLinkFrom: null
        //ncCommodity: "MISC.MISC"
        //ncDeptResp: null
        //ncFactoryCode: "MBUFACTORY"
        //ncInspector: "jmw"
        //ncLineLetters: Array[1]
        //ncLocation: "MBU LOCATION 2"
        //ncLotControlled: "F"
        //ncLotQty: 20
        //ncPartCriticality: "MBU PARTCRITCDE"
        //ncPn: "MK15000-1"
        //ncProgramcode: "MBU CODE 2"
        //ncQtyInsp: 0
        //ncQtyNc: 2
        //ncStatus: "WCL"
        //ncSummary: "test"
        //ncType.autoCloseAfterTaskPlan: "T"
        //ncType.mustEnterClosureComment: "N"
        //ncType.notifyAuthorWhenCls: "T"
        //ncType.restrictCls: "F"
        //ncWhoResp: "jmw"
        //ncnumber: "PD00000405"
        //ncsn: 405
        //nextEscDate: null
        //nonconformPk: 6077
        //operationCode: "INSP"
        //revision: 5
        //secApprGroups: Array[2]
        //serialNumbers: Array[2]
        //stepOrder: 20
        //stepOrderSub: 1
        //taskPlanComplete: "F"
        //whoModified: "jmw"
        //workOrder: "JMW011916-1"





        debugger;
    }
    onclickReassign(selecteditems) {
        $log.info('Reassign Onclick');
        this.navigateToReassign(null);
        this.$state.go('app.nonconformance.ncreassign');
    }
    onclickSerialNum(selecteditems) {
        $log.info('Serial Number Onclick');
        this.$state.go('app.nonconformance.ncserialnumberlist', { ncCreateObj: this.$stateParams.ncCreateObj });
    }
    onclickWorkFlow(selecteditems) {
        $log.info('Workflow Onclick');
        // show modal
    }
    onclickNonconformance() {
        $log.info('Nonconformance Onclick');
        this.$state.go('app.nonconformance.nccreate', { ncCreateObj: this.$stateParams.ncCreateObj });
    }
}


export default NcHeaderController;
