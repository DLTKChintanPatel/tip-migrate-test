// LINT_TAG B0490DDE19262760DFD7C7A6A19B9F25894E9842480938E85214F3985EFF7892
'use strict';
import template from './itemMasterAlternateParts.html!text';
import controller from './itemMasterAlternateParts.controller';

let itemMasterAlternatePartsComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterAlternatePartsComponent;
