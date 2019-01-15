// LINT_TAG A2B96F1ECBE8AA0A9628690A06A8E1A7848EA6AF89D7B277BB591F586D5694A2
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
