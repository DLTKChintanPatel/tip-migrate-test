// LINT_TAG 54437E29D5BF29B3188A0C76BE6B0770DF2DCEAEB0D43796A7F6D2D09004412
'use strict';
import template from './riCriteriaClassificationList.html!text';
import controller from './riCriteriaClassificationList.controller';

let riCriteriaClassificationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCriteriaClassificationListComponent;
