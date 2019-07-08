package iSAFE;

import java.io.File;
import java.util.List;

import de.sstoehr.harreader.HarReader;
import de.sstoehr.harreader.model.Har;
import de.sstoehr.harreader.model.HarEntry;

public class Test {

	public static void main(String[] args) {
		// TODO Auto-generated method stub
		Har har;
		try {
			HarReader harReader = new HarReader();
			har = harReader.readFromFile(new File("C:\\Users\\AUTOTESTDEV\\Downloads\\TrafficChromeHAR\\10.0.1.189.har"));
			List<HarEntry> entries = har.getLog().getEntries();
			for(HarEntry entry : entries) {
				System.out.println("Request: "+entry.getRequest().getUrl()+" Response: "+entry.getResponse().getStatus());
			}
		} catch (Exception e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
	}

}
