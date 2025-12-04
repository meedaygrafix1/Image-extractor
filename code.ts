figma.showUI(__html__, { width: 450, height: 600 });

figma.ui.onmessage = async (msg) => {

  if (msg.type === 'place-images') {
    const imagesData = msg.images; 
    const nodes: SceneNode[] = [];
    
    // Grid settings
    const itemsPerRow = 4; // Grid of 4
    const gap = 40;
    const size = 200;

    // Start position (center of viewport approx)
    const startX = figma.viewport.center.x - ((itemsPerRow * size) / 2);
    const startY = figma.viewport.center.y;

    for (let i = 0; i < imagesData.length; i++) {
      const bytes = imagesData[i];
      
      try {
        const image = figma.createImage(bytes);
        
        // Create a Frame instead of a Rectangle
        const frame = figma.createFrame();
        frame.resize(size, size);
        
        // Calculate Grid Position
        const row = Math.floor(i / itemsPerRow);
        const col = i % itemsPerRow;
        
        frame.x = startX + (col * (size + gap));
        frame.y = startY + (row * (size + gap));
        
        // Set the image as the fill of the frame
        frame.fills = [{
          type: 'IMAGE',
          imageHash: image.hash,
          scaleMode: 'FIT' 
        }];
        
        frame.name = `Image ${i + 1}`;
        
        // Frames in Figma often have clipsContent on by default, which is good for grids
        frame.clipsContent = true;

        figma.currentPage.appendChild(frame);
        nodes.push(frame);
        
      } catch (err) {
        console.log("Error creating image:", err);
      }
    }

    if (nodes.length > 0) {
      figma.currentPage.selection = nodes;
      figma.viewport.scrollAndZoomIntoView(nodes);
      figma.notify(`Imported ${nodes.length} images into Frames!`);
    } else {
      figma.notify("No valid images selected.");
    }
  }
};