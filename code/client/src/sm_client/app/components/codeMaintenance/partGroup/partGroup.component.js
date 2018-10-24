// LINT_TAG 5E225A0FB32916765755B4096F792FB6DE7E14B5ED310B5783D635426F45BBD0
'use strict';
import template from './partGroup.html!text';
import controller from './partGroup.controller';

let partGroupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupComponent;
