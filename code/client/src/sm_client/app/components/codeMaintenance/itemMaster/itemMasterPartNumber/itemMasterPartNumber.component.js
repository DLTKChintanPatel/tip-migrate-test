// LINT_TAG 75AAC76D10001DE9BE4E65DDE99055C9D4594577656480BDA26E0F1A7D08D892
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
