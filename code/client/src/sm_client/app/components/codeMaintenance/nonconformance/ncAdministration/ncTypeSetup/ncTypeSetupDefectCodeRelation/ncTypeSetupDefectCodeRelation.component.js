// LINT_TAG EFC53B3C88D096508A4DCB2B1E64873EEE0A86194914E891D391A460D2E5CDFF
'use strict';

import template from './ncTypeSetupDefectCodeRelation.html!text';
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