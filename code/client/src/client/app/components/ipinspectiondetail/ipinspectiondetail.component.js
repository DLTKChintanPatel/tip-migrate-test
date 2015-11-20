'use strict';
import '/styles/devExTheme.css!';

import template from './ipinspectiondetail.html!text';
import controller from './ipinspectiondetail.controller';
import './ipinspectiondetail.css!';

let ipinspectiondetailComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipinspectiondetailComponent;
