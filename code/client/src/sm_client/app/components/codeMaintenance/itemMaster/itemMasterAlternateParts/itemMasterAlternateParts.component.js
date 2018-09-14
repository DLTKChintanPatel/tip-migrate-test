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
