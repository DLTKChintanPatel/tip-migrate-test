// LINT_TAG 41AB3D09ACF4DFEB4DCB657852DB4F7FC7C520D2C26E9EB555B99EDDEB77512A
'use strict';
import template from './dmHeaderPageQuery.html!text';
import controller from './dmHeaderPageQuery.controller';

let dmHeaderPageQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmHeaderPageQueryComponent;
