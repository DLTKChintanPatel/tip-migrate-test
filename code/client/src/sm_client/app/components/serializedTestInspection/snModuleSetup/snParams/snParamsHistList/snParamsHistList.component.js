// LINT_TAG 62FB873ACB2DF18B87BC2C38945AA15602FDA88663933696F7C1C7724D986C41
'use strict';
import template from './snParamsHistList.html!text';
import controller from './snParamsHistList.controller';

let snParamsHistListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default snParamsHistListComponent;
