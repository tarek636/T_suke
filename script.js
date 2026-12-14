
import { supabase } from './supabase.js';

const accountBtn = document.getElementById('accountBtn');

accountBtn.addEventListener('click', async () => {
  const isLogin = confirm(
      'إذا عندك حساب اضغط موافق لتسجيل الدخول، وإذا ما عندكش اضغط إلغاء لإنشاء حساب.'
        );

          const email = prompt('اكتب بريدك الإلكتروني:');
            if (!email) return;

              const password = prompt('اكتب كلمة المرور:');
                if (!password) return;

                  let result;

                    if (isLogin) {
                        result = await supabase.auth.signInWithPassword({
                              email,
                                    password
                                        });
                                          } else {
                                              result = await supabase.auth.signUp({
                                                    email,
                                                          password
                                                              });
                                                                }

                                                                  if (result.error) {
                                                                      alert('حدث خطأ: ' + result.error.message);
                                                                        } else if (isLogin) {
                                                                            alert('تم تسجيل الدخول بنجاح ❤️');
                                                                              } else {
                                                                                  alert('تم إنشاء الحساب! تحقق من بريدك الإلكتروني لتأكيده.');
                                                                                    }
                                                                                    });
                                                                                    document.body.insertAdjacentHTML('afterbegin', '<h2 style="color:red">JavaScript يعمل ❤️</h2>');