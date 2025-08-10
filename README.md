# Socket.io
- Socket.io is a library
- WebSocket is a communication protocol
- WebSocket and Socket is different

* http protocol
1. client <---communication---> server, first set communication 
2. client ---Req---> server, client send req
3. server ---Res---> client, then server send res.
- Every req create new communication
- Server can't send res without req.

* socket.io protocol

- client <---communication---> server
- they connect until connection break
- server can send res without req.

- Event based communication
1. In-built events  
    - connection - when new connect
    - disconnect - when connect event disconnect.
2. Custom events

-----
- io = server
- socket = single user

- on = listen
- emit = fire event both 

- If listener [on] is server side event fire[emit] from frontend side
- If listener [on] is on client side event fire[emit] from server side 

