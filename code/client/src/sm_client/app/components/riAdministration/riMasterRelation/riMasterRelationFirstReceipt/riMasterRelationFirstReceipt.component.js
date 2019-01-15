'use strict';
import template from './riMasterRelationFirstReceipt.html!text';
import controller from './riMasterRelationFirstReceipt.controller';

let riMasterRelationFirstReceiptComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riMasterRelationFirstReceiptComponent;
