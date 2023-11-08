import { Component,
	Input,
	Output,
	ViewChild,
	ElementRef, 
	EventEmitter} from '@angular/core';
	import { OrgChart } from "d3-org-chart";

export interface TipChartNode {
    className: string;
    description?: string;
    children: TipChartNode[];
}

interface OrgChardNode {
    nodeId: string;
	parentNodeId: string;
	description: string;
}

export type IconType = "NC" | "RI" | "IP";
export type NodeClickEvent = string;
export type IconClickEvent = {
	nodeText: string,
	iconType: IconType 
}

@Component({
	selector: 'tip-node-view',
	templateUrl: './tip-node-view.component.html'
})
export class TipNodeViewComponent{
	@Input() data: TipChartNode;
	@Output() nodeClicked = new EventEmitter<NodeClickEvent>();
	@Output() iconClicked = new EventEmitter<IconClickEvent>();
	@ViewChild("chartContainer") chartContainer: ElementRef;
	chart: any;
	nodeList: OrgChardNode[];

	constructor() { }

	ngOnInit(): void {
		
	}
  
	ngAfterViewInit() {
		if (!this.chart) {
			this.chart = new OrgChart();
		}
	}
  
	ngOnChanges() {
	}

	updateChart(data: TipChartNode, isMoreThanTwoTree?: boolean) {
		if (!this.chart) {
			this.chart = new OrgChart();
		}
		if (!data) {
			return; 
		}
		let attrs = this.chart.getChartState()
		this.prepareData(data);
		this.chart
		.container(this.chartContainer.nativeElement)
			.data(this.nodeList)
			.expandLevel(100)
			.nodeWidth((n) => 200)
			.nodeHeight((n) => 100)
			.onNodeClick(d => {
				this.nodeClicked.emit(this.findDescription(d));
			})
			.nodeContent(d => {
				return `
						<div style="color:white;background-color:#4682b4;text-align: center;font-size:14">${
								d.data.description}
						</div>
					`;
			})
			.render()
			.expandAll();
		if(isMoreThanTwoTree) {
			this.chart.container(this.chartContainer.nativeElement)
				.svgHeight(434)
				.render()
		}
		
		$('#chart-container').find('.nc-icon').on('click', (e) => {
			console.log("elem Nc", e);
			let nodeText = (e.target as any as HTMLElement).parentElement.parentElement.innerHTML.replace('<i class="fa fa-users symbol"></i>', "");
			nodeText = nodeText.replace(/<\/?[^>]+(>|$)/g, "");
			if (this.iconClicked) {
				this.iconClicked.emit({"nodeText": nodeText, "iconType": "NC"});
			}
			e.stopPropagation();
		});
		$('#chart-container').find('.ri-icon').on('click', (e) => {
			console.log("elem Ri", e);
			let nodeText = (e.target as any as HTMLElement).parentElement.parentElement.innerHTML.replace('<i class="fa fa-users symbol"></i>', "");
			nodeText = nodeText.replace(/<\/?[^>]+(>|$)/g, "");
			if (this.iconClicked) {
				this.iconClicked.emit({"nodeText": nodeText, "iconType": "RI"});
			}
			e.stopPropagation();
		});
		$('#chart-container').find('.ip-icon').on('click', (e) => {
			console.log("elem IP", e);
			let nodeText = (e.target as any as HTMLElement).parentElement.parentElement.innerHTML.replace('<i class="fa fa-users symbol"></i>', "");
			nodeText = nodeText.replace(/<\/?[^>]+(>|$)/g, "");
			if (this.iconClicked) {
				this.iconClicked.emit({"nodeText": nodeText, "iconType": "IP"});
			}
			e.stopPropagation();
		});
	}

	prepareData(data: TipChartNode): void{
		this.nodeList = [];
		this.addNode(data, "0", null);
	}

	addNode(node: TipChartNode, id: string, parentId: string): void {
		let chartNode: OrgChardNode = {
			"nodeId": id,
			"parentNodeId": parentId,
			"description": node.description
		}
		this.nodeList.push(chartNode)
		if(node.children && node.children.length > 0) {
			for (let i = 0; i < node.children.length; i++) {
				this.addNode(node.children[i], id+"-"+i.toString(), id);
			}
		}
	}

	findDescription(id: string): string {
		let find = this.nodeList.find(node => node.nodeId == id);
		return find ? find.description : null;
	}
}
  