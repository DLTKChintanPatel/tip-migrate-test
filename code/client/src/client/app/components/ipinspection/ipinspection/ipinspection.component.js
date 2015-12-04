'use strict';
import '/styles/devExTheme.css!';

import template from './ipinspection.html!text';
import controller from './ipinspection.controller';
import './ipinspection.css!';
//import service from './ipinspection.svc';

let ipinspectionComponent = function(){
	return {
		template,
		controller,
//		service,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipinspectionComponent;
