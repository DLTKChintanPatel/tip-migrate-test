'use strict';

import template from '../ncTypeSetupDefectCodeRelation.html-modified.js';
import controller from './ncTypeSetupDefectCodeRelation.controller';

let ncTypeSetupDefectCodeRelationComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupDefectCodeRelationComponent;