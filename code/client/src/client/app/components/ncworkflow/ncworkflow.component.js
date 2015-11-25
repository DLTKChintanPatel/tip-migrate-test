'use strict';
//import '/styles/devExTheme.css!';
import template from './ncworkflow.html!text';
import controller from './ncworkflow.controller';
import './ncworkflow.css!';

let ncworkflowComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncworkflowComponent;
