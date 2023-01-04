Parent > 7m38s
Child > 5m34s x 4 components = 22m16s
Tabs > 3m59s

~10m debug

43m53s Total for MD > Warehouse.



Functionality to generate Parent, List tab, Non-list tab. Separate scripts for all three to make this as abstract as possible.
	-- npm run generate-parent-component tabs=(true/false) <name>
	-- npm run generate-list-component -- <name>
	-- npm run generate-generic-compnent -- <name>
Generator should replace all instances of "Warehouse" with <name>.
	
Idea is to generate a parent indicating whether or not to include template for tabs or not as some views are single page without tabs.
Then if there are tabs generate each individual child tab and add it to the custom tablist settings, either generic(non-list) or list components.
	-- warehouseQuery is in this example a generic component.
	-- lists should be generated similarly to how code-maintenance handled them.
Capability to use a parent as a child as some parent's children have tab lists in them.  (i.e AC > Business Unit > Business Unit Interface).

Example: MD > Warehouse (P: parent, G: Generic, L: List)

			P
			|
    |---|---|---|
	G   L   L   G
	
Example: NON_EXISTANT_EXAMPLE
			
			P
			|
	|---|---|---|
	G   G   G   P
	            |
				|---|---|
				G   L   G

Adding in Tabs with generic component sped up dev time immensly.
Generic importable components that would help
	-- header button row with customizable fields
	-- gridlist component (existing generic could probably be used)
	-- tabs component (existing generic works)
	-- query button row (existing generic would work)
	-- etc.
	
Any additional features can be implemented to generic importable components as needed.
Entire importable generic components can be imported as needed.