// LINT_TAG 65C86CA4862FD009FB29AC1026D5D24372865201B85417830835E30BE406DA76
'use strict';
import template from './receivingInspectionModule.html!text';
import controller from './receivingInspectionModule.controller';

let receivingInspectionModuleComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {
            lang: '=',
			pagescope: '='
		},
		bindToController: true
	};
};

export default receivingInspectionModuleComponent;
