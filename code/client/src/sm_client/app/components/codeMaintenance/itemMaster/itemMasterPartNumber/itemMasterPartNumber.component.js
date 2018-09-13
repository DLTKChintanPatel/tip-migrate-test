// LINT_TAG F75AFF161DCB99C1E2ED2F71B9ADC2D195B9D781C4E1F8355EBB53F27A7103CA
'use strict';
import template from './itemMasterPartNumber.html!text';
import controller from './itemMasterPartNumber.controller';

let itemMasterPartNumberComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterPartNumberComponent;
