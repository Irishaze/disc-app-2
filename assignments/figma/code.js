const artwork = ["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"];
async function build() {
  await figma.loadFontAsync({ family: "Inter", style: "Regular" });
  const collection = figma.variables.createVariableCollection("Meovv palette");
  const colors = {};
  for (const [name, hex] of Object.entries({ paper: "f8f4ef", ink: "292332", plum: "423055", white: "ffffff" })) {
    const rgb = hex.match(/../g).map(value => parseInt(value, 16) / 255);
    const color = { r: rgb[0], g: rgb[1], b: rgb[2] };
    const variable = figma.variables.createVariable(name, collection, "COLOR");
    variable.setValueForMode(collection.defaultModeId, color);
    colors[name] = [figma.variables.setBoundVariableForPaint({ type: "SOLID", color }, "color", variable)];
  }
  function label(parent, value, x, y, size, color = "ink") {
    const text = figma.createText();
    parent.appendChild(text);
    text.characters = value;
    text.fontSize = size;
    text.fills = colors[color];
    text.x = x;
    text.y = y;
    return text;
  }
  const library = figma.createFrame();
  library.name = "Components";
  library.resize(880, 400);
  function component(name, w, h, y, fill) {
    const node = figma.createComponent();
    library.appendChild(node);
    node.name = name;
    node.resize(w, h);
    node.y = y;
    node.fills = colors[fill];
    return node;
  }
  const nav = component("Navigation", 880, 68, 0, "plum");
  label(nav, "Meovv", 24, 17, 26, "white");
  label(nav, "Discover       Saved       My profile", 530, 23, 17, "white");
  const footer = component("Footer", 880, 56, 78, "paper");
  label(footer, "Meovv · Northwestern community", 24, 18, 16);
  const card = component("Student profile", 244, 210, 150, "white");
  const images = artwork.map(data => figma.createImage(figma.base64Decode(data)).hash);
  const portrait = figma.createRectangle();
  card.appendChild(portrait);
  portrait.name = "Avatar";
  portrait.resize(244, 110);
  portrait.fills = [{ type: "IMAGE", imageHash: images[0], scaleMode: "FIT" }];
  label(card, "Alex", 16, 121, 24);
  label(card, "Board games", 16, 161, 16);
  function place(frame, master, x, y) {
    const instance = master.createInstance();
    frame.appendChild(instance);
    instance.x = x;
    instance.y = y;
    return instance;
  }
  const screens = [];
  for (const [i, title] of ["Discover", "Saved", "My profile"].entries()) {
    const screen = figma.createFrame();
    screen.name = title;
    screen.resize(880, 560);
    screen.x = (i + 1) * 930;
    screen.fills = colors.paper;
    place(screen, nav, 0, 0);
    label(screen, title, 40, 96, 48);
    place(screen, footer, 0, 504);
    if (i < 2) {
      label(screen, i ? "People you saved for later." : "Meet Northwestern students through shared interests.", 40, 165, 18);
      const names = i ? ["Alex"] : ["Alex", "Sam", "Robin"];
      names.forEach((name, j) => {
        const item = place(screen, card, 40 + j * 276, 224);
        item.findOne(n => n.type === "TEXT" && n.characters === "Alex").characters = name;
        item.findOne(n => n.type === "TEXT" && n.characters === "Board games").characters = ["Board games", "Photography", "Climbing"][j];
        if (j === 1) item.findOne(n => n.name === "Avatar").fills = [{type:"IMAGE",imageHash:images[1],scaleMode:"FIT"}];
      });
    } else {
      label(screen, "Display name     Alex", 40, 205, 24);
      label(screen, "Interests             Board games", 40, 265, 24);
      label(screen, "Edit profile", 40, 360, 20, "plum");
    }
    label(screen, ["Select a card to open a profile and save it.", "Select a saved profile to see contact details.", "Select Edit profile to update your name and interests."][i], 40, 455, 15);
    screens.push(screen);
  }
  figma.viewport.scrollAndZoomIntoView(screens);
}
build().then(() => figma.closePlugin("Created three Meovv screens")).catch(error => figma.closePlugin(String(error)));
