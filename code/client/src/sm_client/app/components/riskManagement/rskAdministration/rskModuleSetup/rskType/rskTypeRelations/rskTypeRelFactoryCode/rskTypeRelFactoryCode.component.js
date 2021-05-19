// LINT_TAG 263068B4611632E11647D8E86FE187F7614C2ED3B27429B42040B2D3D64EA9E1
'use strict';
import template from './rskTypeRelFactoryCode.html!text';
import controller from './rskTypeRelFactoryCode.controller';

let rskTypeRelFactoryCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default rskTypeRelFactoryCodeComponent;