'use strict';
import template from './ipinspectiondetail.html!text';
import controller from './ipinspectiondetail.controller';

let ipinspectiondetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: false,
		bindToController: false
	};
};

export default ipinspectiondetailComponent;
