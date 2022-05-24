// LINT_TAG 263068B4611632E11647D8E86FE187F7614C2ED3B27429B42040B2D3D64EA9E1
'use strict';
import template from './caTypeRelFactoryCode.html-modified.js';
import controller from './caTypeRelFactoryCode.controller';

let caTypeRelFactoryCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelFactoryCodeComponent;