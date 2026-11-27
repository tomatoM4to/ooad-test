document.addEventListener('DOMContentLoaded', function() {
  // Send button click handler
  const sendButton = document.querySelector('.send-button');
  const responseArea = document.getElementById('responseArea');

  sendButton.addEventListener('click', function() {
    const textarea = document.querySelector('textarea');
    const userInput = textarea.value.trim();

    if (userInput === '') return;

    // Show typing indicator
    responseArea.innerHTML = '<div class="typing-indicator">생각하는 중...</div>';

    // Simulate API call with timeout
    setTimeout(function() {
      displayResponse(userInput);
    }, 1000);

    textarea.value = '';
  });

  // Handle Enter key
  const textarea = document.querySelector('textarea');
  textarea.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendButton.click();
    }
  });

  function displayResponse(input) {
    const responses = [
      `네모트론: "${input}"에 대해 이야기를 해볼 수 있어요! 저는 다양한 주제에 대해 도와드릴 수 있답니다.`,
      `흥미로운 질문이에요! "${input}"에 대해 내가 아는 내용을 공유해 볼게요.`,
      `나는 "${input}"에 대해 이야기하는 것을 좋아해요. 저는 방대한 지식베이스를 가지고 있답니다.`,
      `좋아요! "${input}"에 대해 이야기해 봅시다. 어떤 주제든 저는 준비돼 있어요.`
    ];

    const randomIndex = Math.floor(Math.random() * responses.length);
    const responseText = responses[randomIndex];

    responseArea.innerHTML = `<div class="response-message">${responseText}</div>`;
  }
});