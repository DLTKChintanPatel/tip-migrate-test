'use strict';
var correctiveAction = requirePO('CorrectiveAction');

var Identification = function () {
    var self = this;
    self.parent = correctiveAction;
    self.name = self.parent.name + '.Identification';
    self.link = self.parent.identificationTab;
    self.title = browser.params.appTitle;
    self.url = self.parent.identificationUrl;
    self.scope = self.parent.scope.$('caidentification');

    //Main section:
    self.summaryField = self.scope.$('textarea#caSummary');
    self.supplierField = self.scope.$('input#caSupplier');
    self.workCenterField = self.scope.$('input#workCenter');
    self.poNumberField = self.scope.$('input#caPo');
    self.mfgPartNumberField = self.scope.$('input#mfgPartNumber');
    self.siteCodeField = self.scope.$('input#siteCode');
    self.workOrder = self.scope.$('input#workOrder');
    self.poLineNumberField = self.scope.$('input#caLn');
    self.dateCreatedField = self.scope.$('input#caDateCreat');
    self.locationCodeField = self.scope.$('input#caLocation');
    self.releaseNumberField = self.scope.$('input#releaseNum');
    self.supplierPartNumberField = self.scope.$('input#caSupPn');
    self.workSupervisorField = self.scope.$('input#workSupervisor');

    //Quantity section:
    self.lotField = self.scope.$('input#caLotQty');
    self.inspectedField = self.scope.$('input#caQtyInsp');
    self.nonconforming = self.scope.$('input#caQtyNc');

    //Item Details section:
    self.partNumberField = self.scope.$('input#caPn');
    self.partDescriptionField = self.scope.$('input#partDescription');
    self.partRevisionField = self.scope.$('input#caPnRev');
    self.commodityCodeField = self.scope.$('input#caCommodity');
    self.endUsePartModelNumber = self.scope.$('input#caModelNumber');
    self.partCriticalityField = self.scope.$('input#caPartCriticality');
    self.moistureSensitivityField = self.scope.$('input#mslLevel');
    self.productGroupField = self.scope.$('input#productGroup');
    self.productSubGroupField = self.scope.$('input#productSubgroup');
    self.endItemSerialNumberField = self.scope.$('input#caEndItemSn');

    //Last section:
    self.dateResponseDueField = self.scope.$('input#caDateReq');
    self.contractField = self.scope.$('input#caContract');
    self.drawingNumberField = self.scope.$('input#caDrawNum');
    self.plannerField = self.scope.$('input#planner');
    self.buyerField = self.scope.$('input#caBuyer');
    self.dateResponseReceivedField = self.scope.$('input#dateResponseReceived');
    self.authorField = self.scope.$('input#caInspector');
    self.drawingRevisionField = self.scope.$('input#caDrawRev');
    self.dateExtendedField = self.scope.$('input#caExtension');
    self.dateIdentifiedField = self.scope.$('input#dateIdentified');
    self.linkedModuleCodeField = self.scope.$('input#modLinkFrom');
    self.linkedSequenceNumberField = self.scope.$('input#modLinkSn');
    self.revisedByField = self.scope.$('input#whoModified');
    self.dateRevisedField = self.scope.$('input#dateModified');
    self.factoryCodeField = self.scope.$('input#caFactoryCode');
    self.programCodeField = self.scope.$('input#caProgramcode');
    self.projectField = self.scope.$('input#caProject');
    self.customerCaNumberField = self.scope.$('input#customerCanumber');
    self.customerField = self.scope.$('input#customerNumber');
    self.customerDueDateField = self.scope.$('input#customerDueDate');
    self.dateSubmittedToCustomerField = self.scope.$('input#dateSubmitToCust');
    self.fracasIdentifierField = self.scope.$('input#fracasIdentifier');
    self.lotCodeField = self.scope.$('input#lotNumber');
    self.salesOrderNumberField = self.scope.$('input#salesOrderNumber');
    self.salesOrderLineNumberField = self.scope.$('input#salesOrderLineNumber');
    self.priorityRatingField = self.scope.$('input#caPriority');
};
module.exports = new Identification();