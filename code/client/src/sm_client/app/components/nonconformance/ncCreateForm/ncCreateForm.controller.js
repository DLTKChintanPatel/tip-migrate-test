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
        this.initialize();

    
        this.activate();
    }

    initialize(){
        this.scope ={}
        this.nclines = [];
        this.causeCode =""
        this.scope.currentNumber = 0
        this.defectNumber = 0;
        this.isReadOnly = false
        this.valueStreamDropdown = ["Area Flood", "Roadway", "Edge", "Indoor", "Accessories"];
        this.mfgLocationDropdown = ["MFGXCC", "MFGXIG","MFGOSQ"];
        this.partNumberDropdown = ["SAMPLE-PART-A", "SAMPLE-PART-B", "SAMPLE-PART-C"];
        this.defectDropdown = [
            "FIT / DIMENTIONAL ISSUE",
            "STRIPPED HOLE",
            "CRACKED / BENT / BROKEN",
            "FIP / TIM / SILICON",
            "CONNECTOR",
            "SOLDER ISSUE",
            "WIRING ISSUE",
            "TEST ISSUE",
            "NONFUNCTIONAL",
            "SCRATCHED / SCUFFED",
            "DISCOLORATION",
            "MISSING PAINT",
            "SURFACE INCONSISTENT",
            "CONTAMINATION/DIRTY",
            "DIODE - COLOR MISSING, BROKEN, FAIL TEST",
            "OPTIC - MISSING, BROKEN, CRACKED, WRONG DEGREE, WRONG OPTIC",
            "BAD WIRE - SOLDER, SHORT WIRE",
            "LED BOARD/ARRAY - MISSING THERMISTER, BROKEDN, BAD WELD"
        ]
        this.defectOriginDropDown = [
            "Supplier", "In-house"
        ]

        this.ncRecord = {}
        this.ncRecord.ncQtyNc = 1
        this.ncRecord.processCode = ""
        this.ncRecord.ncInspector = ""
        this.ncRecord.ncFactoryCode =""
        this.causeCode = ""
        this.ncRecord.ncSummary = ""
        this.ncRecord.workOrder = ""
        this.ncRecord.ncPn = ""
        this.userData = this.dataService.getUser().getUserData();
        let monthNames = ["January", "February", "March", "April", "May", "June",
                "July", "August", "September", "October", "November", "December"
            ];
        let currentDate = new Date();
        this.currentDateString = monthNames[currentDate.getMonth()] + "  "+ currentDate.getDate() +"  " + currentDate.getFullYear()
        $("#currentDateHolder").html(this.currentDateString);
    }
    
    activate() {
        super.activate();
        // this.initAttachmentBars();
    }

    nWin() {
        // this.isReadOnly = true;
        // $('#tab_identification select, #tab_identification input, #tab_identification textarea').each(function(){
        //     $(this).prop("disabled",true)
        // })
        // let html = $("#ncForm").html();
        let defectHTML =""
        let numberOfDefects = $("#defectDiv .row").length;
        for(let i =0;i<numberOfDefects;i++){
            let defectString = $("#defectCode"+i).find("option:selected").text();
            let newDefectHTML =""

                if(i == 0 ){
                    newDefectHTML= '<div class="row margin-btn-rows"> <div class="col-md-2 col-sm-3"><label>Defect</label></div><div class="col-md-4  col-sm-6"><input type="text" value="'+ defectString +'"  class="form-control" disabled="true" style="background-color:#ff5151"></div><div class="col-md-3 col-sm-3"></div> </div>';                
                }
                else{
                    if(defectString != ""){
                        newDefectHTML= '<div class="row margin-btn-rows"> <div class="col-md-2 col-sm-3"><label>&nbsp;</label></div><div class="col-md-4 col-sm-6"><input type="text" value="'+ defectString +'"  class="form-control" disabled="true" style="background-color:#ff5151"></div><div class="col-md-3 col-sm-3"></div> </div>';                                
                    }
                }
                defectHTML = defectHTML + newDefectHTML;
        }
            
        let html = '<div id="ncForm" style="background-color:#ff5151">'+
        '<div >'+
            '<div class="row" style="background-color: white; margin-left: 0; margin-right: 0;height: 87px" >'+
                '<div class="col-md-12 col-sm-12" style="padding: 0">'+
                    '<img style="width:100%;height:57px" src="https://user-images.githubusercontent.com/14492913/32692478-485a8cd8-c6de-11e7-83c7-0d460ca9460f.png" alt="">'+
                    '<p id="currentDateHolder" style="position: relative; left: calc(100% - 153px)">'+ this.currentDateString+'</p>'+
                '</div>'+
            '</div>'+
        '</div>'+
        '<div class="tipitem margin-betn-divs white-bk" style="padding: 26px;border-top-color: #428DC9" >'+
           ' <div class="row margin-btn-rows" id="ncFormContent">'+
                '<div class="col-md-8 col-sm-8">'+
                    '<div class="row margin-btn-rows">'+
                       ' <div class="col-md-2 col-sm-3">'+
                            '<label>Value Stream</label>'+
                        '</div>'+
                        '<div class="col-md-4 col-sm-4">'+
                            '<input type="text" value="'+ this.ncRecord.processCode +'"  class="form-control" disabled="true" style="background-color:#ff5151"> '+                                 
                        '</div>'+
                        '<div class="col-md-1 col-sm-2">'+
                           ' <label>MFG Location</label>'+
                        '</div>'+
                        '<div class="col-md-3 col-sm-3">'+
                            '<input type="text" value="'+ this.ncRecord.ncFactoryCode +'"  class="form-control" disabled="true" style="background-color:#ff5151"> '+    
                        '</div>'+
                    '</div>'+
                    '<div class="row margin-btn-rows">'+
                        '<div class="col-md-2 col-sm-3">'+
                           ' <label>Entered By</label>'+
                        '</div>'+
                        '<div class="col-md-4 col-sm-6">'+
                            '<input type="text" value="'+this.ncRecord.ncInspector+'"  class="form-control" disabled="true" style="background-color:#ff5151">'+                                 
                        '</div>'+
                    '</div>'+
                    '<div class="row margin-btn-rows">'+
                        '<div class="col-md-2 col-sm-3">'+
                            '<label>Work Order</label>'+
                        '</div>'+
                        '<div class="col-md-4 col-sm-6">'+
                            '<input type="text" value="'+this.ncRecord.workOrder+'"  class="form-control uppercase" disabled="true" style="background-color:#ff5151">'+                              
                        '</div>'+
                    '</div>'+
                    '<div class="row margin-btn-rows">'+
                        '<div class="col-md-2 col-sm-3">'+
                            '<label>Part Number</label>'+
                        '</div>'+
                        '<div class="col-md-4 col-sm-6">'+
                            '<input type="text" value="'+this.ncRecord.ncPn+'"  class="form-control uppercase" disabled="true" style="background-color:#ff5151">'+  
                        '</div>'+
                        '<div class="col-md-1 col-sm-1">'+
                            '<label>Qty</label>'+                                 
                        '</div>'+
                        '<div class="col-md-2 col-sm-2">'+
                            '<input type="number" value="'+this.ncRecord.ncQtyNc+'"  class="form-control uppercase" step="any" disabled="true" style="background-color:#ff5151">'+
                        '</div>'+
                    '</div>'+
                    '<div class="row margin-btn-rows" >'+
                        '<div class="col-md-12 col-sm-12" id="defectDiv">'+
                        defectHTML +
                        '</div>'+
                    '</div>'+
                    '<div class="row margin-btn-rows">'+
                        '<div class="col-md-2 col-sm-3">'+
                            '<label>Other / Comments</label>'+
                        '</div>'+
                        '<div class="col-md-4 col-sm-6">'+
                            '<textarea id="" name="ncComment" maxlength="" class="form-control"  style="height:107px;background-color:#ff5151" disabled="true">'+ this.ncRecord.ncSummary +'</textarea>'+                           
                        '</div>'+    
                    '</div>'+
                    '<div class="row margin-btn-rows">'+
                        '<div class="col-md-2 col-sm-3">'+
                            '<label>Defect Origin</label>'+
                        '</div>'+
                        '<div class="col-md-4 col-sm-6">'+
                            '<input type="text" value="'+this.causeCode+'"  class="form-control uppercase" disabled="true" style="background-color:#ff5151">'+ 
                        '</div>'+  
                    '</div>'+
                '</div>'+
            '</div>'+
        '</div>'+
    '</div>'
        // let compiledHTML = $.extend( {}, this.$compile(html)(scope) );
        let styles = '<style>.margin-btn-rows{margin-top: 5px;margin-bottom: 5px;} body{background-color:#ff5151} .uppercase{text-transform:uppercase}</style>'
        let links ='<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css"><script src="https://ajax.googleapis.com/ajax/libs/jquery/3.2.1/jquery.min.js"></script><script src="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/js/bootstrap.min.js"></script>'+styles
        var w = window.open();
        // $(w.document.head).html(links);
        w.document.write(links+html);
        // w.document.close();
        // $('#tab_identification select, #tab_identification input, #tab_identification textarea').each(function(){
        //     $(this).prop("disabled",false)
        // })
        // this.initialize();
        this.$state.go('app.nonconformance.nccreateform', {}, { reload: true });
        // this.$state.go('app.nonconformance.nccreateform', {}, { reload: true });
        //   this.isReadOnly = false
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
        let newDefectHTML= '<div class="row margin-btn-rows" id="defectRow'+this.defectNumber +'"> <div class="col-md-2 col-sm-3"><label></label></div><div class="col-md-4  col-sm-6"><select id="defectCode'+this.defectNumber +'" ng-model="vm.defect'+this.defectNumber+'" class="form-control" ng-options="defect for defect in vm.defectDropdown"></select></div><div class="col-md-3 col-sm-3"><div ng-click="vm.addDefect()" class="plus-btn-for-cree"><span class="glyphicon glyphicon-plus"></span></div></div> </div></div>';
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
