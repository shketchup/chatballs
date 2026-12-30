# How to add chatballs to your stream:
- Download the files
- Open streamer.bot and enable WebSocket Server in the Servers/Clients menu, then run it
- Add the index.html file as a browser source in OBS

if you would like to change any settings, you can find them in config.js

That's it! You should now see that when a chatter leaves a message, they are added as a ball to the stream and any subsequent messages will make the ball move around

*if you want to use chatballs without streamer.bot, then use the version on the comfyjs branch*
# TODO
- [X] Create fork switching comfy.js to the streamer.bot websocket app client to allow for channel point interactions
- [ ] Make messages that tag someone move ball towards theirs if they are in the chat
- [ ] Add a blacklist on users that can appear
- [ ] Add a way to display username over ball
- [ ] Make multiple messages stack above ball instead of overwriting
