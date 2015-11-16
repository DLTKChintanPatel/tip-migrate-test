'use strict';
import template from './ipinspection.html!text';
import controller from './ipinspection.controller';
import './ipinspection.css!';
import 'DevExpress/bower-devextreme/css/dx.common.css!';
import 'DevExpress/bower-devextreme/css/dx.light.css!';


let ipinspectionComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipinspectionComponent;
