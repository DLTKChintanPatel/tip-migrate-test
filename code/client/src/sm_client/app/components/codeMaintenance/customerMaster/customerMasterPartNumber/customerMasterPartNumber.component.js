// LINT_TAG 4E87CECE302F5687588F1321F81139D2CFB3E39B983DD14DFAB85FC4200B3B63
'use strict';
import template from './customerMasterPartNumber.html!text';
import controller from './customerMasterPartNumber.controller';

let customerMasterPartNumberComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default customerMasterPartNumberComponent;
