'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
const REST = new WeakMap();

class PartReplacementController extends ComponentController {
    constructor (dataService, $state, $stateParams, $q, PartReplacementService, $scope, $element){
        super('partreplacement', dataService, $state, $q, $scope);
        
        REST.set(this, dataService);   
        $log.info('PartReplacementService',PartReplacementService);
        this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.name = 'partreplacement';
        this.partreplacementservice = PartReplacementService;     
        this.navFromPartReplacement = false;   
        this.$state = $state;            
        
        this.self = this;
        this.uniqSnPn = false;                  
        super.activate();
        this.ulSn = "";
        this.ulPn = "";
        this.removedSn = "";
        this.removedPn = "";
        this.replacementSn = "";
        this.replacementPn = "";
        this.closePartReplacement  = () =>{
            $element.trigger('CLOSE_PART_REPLACEMENT', {});
        }
      
        this.activate();
        this.bindTabKey();    
     }   

     navToTCDetailConfig (){
         this.navFromPartReplacement = true;
         let params = [{
             navFromPartReplacement :this.navFromPartReplacement,
             partNumber: "JMW_PART_SN",
             serialNumber: "J1075",
             businessUnit: this.dataService.getUser().getUserData().businessUnit
         }];
         this.$state.go("app.traceableconfiguration.tcdetailconfiguration",{data: params});
     }
    bindTabKey(){
        $(document).delegate('#partReplacement', 'keydown', (e) => {
            var keyCode = e.keyCode || e.which;
            if (keyCode == 9 || keyCode == 13) {
                // e.preventDefault();
                if(this.uniqSnPn){
                    this.getPnBySn();
                }
            }
        });
    }

    getPnBySn(){
        let businessUnit = this.self.dataService.getUser().getUserData().businessUnit;
            let request = {
                            serialNumber: this.ulSn.toUpperCase() ,
                            businessUnit: businessUnit    
                        };
            // this.partreplacementservice.getSnParameter(request).then(data => {
                this.dataService.getPnBySn(request).then(result => { 
                let data = result.data;
                console.log('getPnBySn ', data);
                if(data.partNumber){
                    this.ulPn = data.partNumber;
                }
        });
    }
    activate() {
            let businessUnit = this.self.dataService.getUser().getUserData().businessUnit;
            let request = {
                            businessUnit: businessUnit    
                        };
            // this.partreplacementservice.getSnParameter(request).then(data => {
                this.dataService.getSnParameter(request).then(result => { 
                let data = result.data;
                console.log('snParameter ', data);
                if (data.uniqSnParameter) {
                    if(data.uniqSnParameter == 'P'){
                        this.uniqSnPn = false;
                    }else if(data.uniqSnParameter == 'S'){
                        this.uniqSnPn = true;
                    }
                }
            });

            $("#ulSn").focus(); 
        };
    }

export default PartReplacementController;
