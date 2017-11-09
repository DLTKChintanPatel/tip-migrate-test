'use strict';
import $log from 'hlog';
import NonconformanceController from '../nonconformance.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys , getGridInstance } from '../../grid/grid.controller';

class ncCreateFormController extends NonconformanceController {
    constructor(ncCreateFormService, dataService, $state, nonconformancedomain, $stateParams, $q, $scope, $location, $timeout, $compile) {
        super('ncCreateForm', dataService, nonconformancedomain, $state, $stateParams, $q, $scope, $timeout, $location);
        this.$compile = $compile;
        this.$scope = $scope;
        this.name = 'ncCreateForm';
        this.ncCreateFormService = ncCreateFormService;
        this.scope ={}
        this.nclines = [];
        this.causeCode =""
        this.scope.currentNumber = 0
        this.defectNumber = 0;
        this.valueStreamDropdown = ["Area Flood", "Roadway", "Edge", "Indoor", "Accessories"];
        this.mfgLocationDropdown = ["MFGXCC", "MFGXIG","MFGOSQ"];
        this.defectDropdown = {
            "FIT":"FIT / DIMENTIONAL ISSUE",
            "STR":"STRIPPED HOLE",
            "CRA":"CRACKED / BENT / BROKEN",
            "FIP":"FIP / TIM / SILICON",
            "CON":"CONNECTOR",
            "SOL":"SOLDER ISSUE",
            "WIR":"WIRING ISSUE",
            "TEST":"TEST ISSUE",
            "FUNC":"NONFUNCTIONAL",
            "SCRATCH":"SCRATCHED / SCUFFED",
            "DISC":"DISCOLORATION",
            "MISS":"MISSING PAINT",
            "SURF":"SURFACE INCONSISTENT",
            "CONT":"CONTAMINATION/DIRTY",
            "DIODE":"DIODE - COLOR MISSING, BROKEN, FAIL TEST",
            "OPTIC":"OPTIC - MISSING, BROKEN, CRACKED, WRONG DEGREE, WRONG OPTIC",
            "BAD":"BAD WIRE - SOLDER, SHORT WIRE",
            "LED":"LED BOARD/ARRAY - MISSING THERMISTER, BROKEDN, BAD WELD"
        }
        this.defectOriginDropDown = {
            "SUP":"Supplier", 
            "INH":"In-house"
        };
        this.ncRecord = {}
        this.userData = this.dataService.getUser().getUserData();
        let monthNames = ["January", "February", "March", "April", "May", "June",
                "July", "August", "September", "October", "November", "December"
            ];
        let currentDate = new Date();
        let currentDateString = monthNames[currentDate.getMonth()] + "  "+ currentDate.getDate() +"  " + currentDate.getFullYear()
        $("#currentDateHolder").html(currentDateString);
        // this.activate();
    }
    
    activate() {
        super.activate();
        // this.initAttachmentBars();
    }

    createNc(){
        this.clickAdd();
        this.ncRecord.businessUnit = this.userData.businessUnit;
        this.ncRecord.ncType = "PD";
        this.ncRecord.ncSupplier = this.userData.restrictSupplier;
        this.ncRecord.ncPn = (this.ncRecord.ncPn).toUpperCase();
        this.ncRecord.workOrder = (this.ncRecord.workOrder).toUpperCase();
        let ncLineList = angular.copy(this.nclines);
        let ncRecordParams = {};
        ncRecordParams.nonconformance = angular.copy(this.ncRecord);
        ncRecordParams.loginId = this.userData.loginId;
        ncRecordParams.businessUnit = this.userData.businessUnit;
        ncRecordParams.isNcCreating = true;
        ncRecordParams.isNcUpdating = false;
        ncRecordParams.ncsn = 0;
        ncRecordParams.isSerialized = false
        ncRecordParams.isLotControlled = false
        ncRecordParams.ncLineList = ncLineList;

        this.ncCreateFormService.createNcFromCreateNcForm(ncRecordParams)
        .then(data => {
            $log.info('Received: ', data);
            let message = data.message;
            if (message) {
                if (message.indexOf("exception") >= 0) {
                    this.warningMessage = message;
                } else {
                    this.warningMessage = this.vari[0][message];
                }
                angular.element('#warningMess').modal('show');
            } else {
                this.$state.go('app.nonconformance.nclist');
            }
        });
    }

    addDefect(){
        this.defectNumber++;
        let newDefectHTML= '<div class="row margin-btn-rows"> <div class="col-md-2 col-sm-3"><label></label></div><div class="col-md-4  col-sm-6"><select id="defectCode'+this.defectNumber +'" ng-model="vm.defect'+this.defectNumber+'" class="form-control" ng-options="key as value for (key , value) in vm.defectDropdown"></select></div><div class="col-md-3 col-sm-3"><div ng-click="vm.addDefect()" class="plus-btn-for-cree"><span class="glyphicon glyphicon-plus"></span></div></div> </div></div>';
        let compiledHtml = this.$compile(newDefectHTML)(this.$scope)
        $("#defectDiv").append(compiledHtml);
    }

    clickAdd() {
        $log.info('clickAdd');
        // if (this.scope.letterHighest === 'ZZ') {
        //     this.warningMessage = 'You have already created the maximum number of NC Lines. Please delete one and try again.';
        //     angular.element('#warningMess').modal('show');
        //     return;
        // }
        // this.saveData().then(data => {
            this.scope.currentNumber = 0
            let numberOfDefects = $("#defectDiv .row").length;
            for(let i=0;i<numberOfDefects;i++){
                let defectString = $("#defectCode"+i).find("option:selected").val();
                let defect = defectString.substring(7);
                if(defect != ""){
                    this.ncLineItem =
                    {
                        "ncsn":0,
                        "ncLetter": this.getLetterFromNumber(this.scope.currentNumber),
                        "lineQty":1,
                        "causeCode":this.causeCode,
                        "disposition":'',
                        "defectCode":defect,
                        "nclineMtsn":0,
                        "loginid":this.userData.loginId,
                        "ndate":null,
                        "canumber":'',
                        "ncLetterOrd":0,
                        "popupComplete":'F',
                        "defectQty":1,
                        "attachmentGrp":0,
                        "businessUnit":this.userData.businessUnit,
                        "defectLocation":'',
                        "complainCode":'',
                        "revision":1,
                        "isTextRevised":'F',
                        "dispPn":'',
                        "dispPnSn":'',
                        "childDocNcsn":0,
                        "processCode":'',
                        "isPopupRevised":'F',
                        "isAttachmentRevised":'F',
                        "detailTaskPlanReq":'F',
                        "isLetterDeleted":'F',
                        "referenceDesignator":null,
                        "investigationMtsn":0,
                        "attachmentGrpInvestigation":0,
                        "isInvestTextRevised":'F',
                        "isInvestAttachmentRevised":'F',
                        "modLinkFrom":null,
                        "modLinkSn":0
                    };
                    this.nclines.push(this.ncLineItem);
                    this.scope.currentNumber++;
                    this.scope.letterHighest = this.ncLineItem.ncLetter;
                }
            }
            
        // });
              
    }

    getNumberFromLetter(letter) {
        if (letter.length > 1) {
            return (letter.charCodeAt(0) - 64) * 26 + letter.charCodeAt(1) - 65;
        } else {
            return letter.charCodeAt(0) - 65;
        }
    }

    getLetterFromNumber(currentNumber) {
        if (currentNumber < 0) {
            return '';
        }
        let firstLetter = '';
        let secondLetter = '';
        if (currentNumber / 26 < 1) {
            firstLetter = '';
        } else {
            firstLetter = String.fromCharCode((currentNumber / 26) + 64);
        }
        secondLetter = String.fromCharCode((currentNumber % 26) + 65);
        return firstLetter + secondLetter;
    }
      
    cancel(){
        this.$state.go('app.nonconformance.nccreateform', {}, { reload: true });
    }


}

export default ncCreateFormController;
