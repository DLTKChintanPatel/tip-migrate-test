// Have to import angular first before angular-mocks
// https://github.com/Workiva/karma-jspm/issues/23
'use strict';
import angular from 'angular';
import 'angular-mocks';
import TcDetailModule from './tcDetail'
import TcDetailController from './tcDetail.controller';
import TcDetailComponent from './tcDetail.component';
import TcDetailTemplate from './tcDetail.html!text';

describe('TcDetail', ()=>{
	let $rootScope,
	makeController;

	beforeEach(angular.mock.module(TcDetailModule.name));
	beforeEach(angular.mock.inject((_$rootScope_)=>{
		$rootScope = _$rootScope_;
		makeController = ()=>{
			return new TcDetailController();
		};
	}));

	describe('Module', ()=>{
		// test things about the component module
		// checking to see if it registers certain things and what not
		// test for best practices with naming too
		// test for routing
	});

	describe('Controller', ()=>{
		// test your controller here

		it('should have a name property [REMOVE]', ()=>{ // erase me if you remove this.name from the controller
			let controller = makeController();

			expect(controller).to.have.property('name');
		});
	});

	describe('Template', ()=>{
		// test the template
		// use Regexes to test that you are using the right bindings {{  }}

		it('should have name in template [REMOVE]', ()=>{
			expect(TcDetailTemplate).to.match(/{{\s?vm\.name\s?}}/g);
		});
	});


	describe('Component', ()=>{
			// test the component/directive itself
			let component = TcDetailComponent();

			it('should use the right template',()=>{
				expect(component.template).to.equal(TcDetailTemplate);
			});

			it('should use controllerAs', ()=>{
				expect(component).to.have.property('controllerAs');
			});

			it('should use the right controller', ()=>{
				expect(component.controller).to.equal(TcDetailController);
			});
	});
});






