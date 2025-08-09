// Replace the old function with this one
async function createPeerConnection() {
    peerConnection = new RTCPeerConnection(servers);
    
    // Add new event listeners for debugging
    peerConnection.oniceconnectionstatechange = (event) => {
        console.log('ICE Connection State:', peerConnection.iceConnectionState);
        callStatus.textContent = `Call status: ${peerConnection.iceConnectionState}`;
    };

    peerConnection.onicegatheringstatechange = (event) => {
        console.log('ICE Gathering State:', peerConnection.iceGatheringState);
    };

    localStream.getTracks().forEach((track) => {
      peerConnection.addTrack(track, localStream);
    });
    peerConnection.ontrack = (event) => {
      remoteVideo.srcObject = event.streams[0];
    };
    peerConnection.onicecandidate = (event) => {
      if (event.candidate) {
        roomRef.child('calleeCandidates').push(event.candidate.toJSON());
      }
    };
}