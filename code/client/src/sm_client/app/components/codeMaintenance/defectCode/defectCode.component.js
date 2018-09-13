// LINT_TAG 3BB507F1CC97DDC6EAC5CA7DDB8C8F2B9486909460BA10149700DAAEFA1BE672
'use strict';
import template from './defectCode.html!text';
import controller from './defectCode.controller';

let defectCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default defectCodeComponent;