// LINT_TAG 3FAE0CE83755D8677857F8B6EA4DA36474EE752BB8279E866FECC00208145917
'use strict';
import template from './caTypeRelDefectLocation.html!text';
import controller from './caTypeRelDefectLocation.controller';

let caTypeRelDefectLocationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelDefectLocationComponent;