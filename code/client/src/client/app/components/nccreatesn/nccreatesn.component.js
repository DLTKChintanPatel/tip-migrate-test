'use strict';
import '/styles/devExTheme.css!';
import template from './nccreatesn.html!text';
import controller from './nccreatesn.controller';
import './nccreatesn.css!';

let nccreatesnComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default nccreatesnComponent;
