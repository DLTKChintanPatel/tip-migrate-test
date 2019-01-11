// LINT_TAG 7E9BE46C3D1FADEA43C93A413CFC8DB8B3E354C639DACB2E4D539E4278F5BBF
'use strict';
import template from './RISkipLot.html!text';
import controller from './RISkipLot.controller';

let RISkipLotComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
			parentscope: '=',
			okfunction: '@',
		},
		bindToController: true
	};
};

export default RISkipLotComponent;