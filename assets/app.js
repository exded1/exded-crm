window.EXDED_CRM_SW = true;
/* Фирменный знак EXDED. Собран из exded-logo-transparent-512.png — других источников знака нет.
   logo — для интерфейса, значка вкладки и значка «На экран «Домой»».
   pdf  — тот же знак для шапки документов: маска и доли самого знака в картинке. */
window.EXDED_BRAND = {
  logo: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAA1WklEQVR4nO3deZwcdZ3/8XdVT89kckKAwCYBBjJdPWEWFswGwmFIcBEFFEQiumCQn6IcBhFF7oCBBHBFULnjD1kgcinLLaD8iMByxSAQhqSrOxeEQLgzuTPT9f39IYuykszVM5+q6tfz8ciDf3T61V0z/f30t7urJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACD9POsAoDMaGhq2qK+vHxlF0RDn3GBJQyQNtu4CJLVKWul5Xqvv+yvXrVu3bMmSJR9YRwEdYQBA7EyYMKFm2bJlB/i+P07S7h/+28k0CuiaxZJekPSCc+7pESNGPDZ79ux24ybgYxgAEBd+EAT7eJ43yTl3lKRtrYOACnpf0v1RFN05ZMiQh+bOndtmHQQwAMDUyJEj6+vr67/led4PJO1o3QP0gcWSLtu4ceP/XbJkyXrrGFQvBgBY8XK53Nd837/YObeDdQxgYKlz7qxisXirdQiqEwMA+tzo0aN3LJfLMyUdaN0CxMA9kr4VhuE71iGoLgwA6FO5XO5Qz/NukrSldQsQIyskHReG4e+tQ1A9fOsAVI8gCM7yPO9esfgD/9u2ku7P5/M/sg5B9WAHAH0iCIILJJ1v3QEkwKVhGJ5pHYH0YwBAb/OCIPippNOsQ4AEuSoMwymSnHUI0ou3ANCrgiC4SCz+QFednM/np1lHIN3YAUCvCYLgcEl3id8zoDuc53lHFQqFO61DkE48MaNXBEHQJOlZcb5+oCdWR1E0rlQqtViHIH14CwAVl8/nBznn7hWLP9BTA33fv6u5uXmgdQjShwEAFRdF0YWe5+WsO4CUCNra2i6wjkD68BYAKiqfz+/mnJsrqca6BUiR9iiK9iyVSn+xDkF6sAOASvIlXSsWf6DSanzfv048Z6OC+GVCxeRyueOdc3tbdwApNTaXyx1vHYH04C0AVERzc/PAtra2kv56SlMAvePtKIoaS6VSq3UIko8dAFREW1vb6WLxB3rbNr7vc2ItVAQ7AOixUaNGDctkMiVJg6xbgCqwOpvN5lpaWt60DkGysQOAHvN9/wKx+AN9ZWBbW9t51hFIPnYA0COjR4/OlcvlFklZ6xagirRL2jUMwwXWIUgudgDQI+3t7TPE4g/0tRpJXCwIPcIOALotCII9JT0jfo8ACy6Kon1LpdLT1iFIJnYA0BMXi8UfsOL5vn+JdQSSiwEA3ZLL5Q6RdIB1B1DlxgdBcLB1BJKJAQDd4Xued5F1BABJ0iWSMtYRSB4GAHRZLpebLGl36w4AkqRdgyA4xjoCycP7t+iShoaGfnV1dQXn3A7WLQA+8vratWtzy5YtW2cdguRgBwBdks1mp7D4A7Ezor6+/mTrCCQLOwDotIaGhi1qa2sXShpq3QLgH3yQzWZHtbS0vGcdgmRgBwCdVldXd7ZY/IG42mLjxo1nWEcgOdgBQKcEQTDC87zQOdffugXAJq1vb2/PL1q06FXrEMQfOwDorItY/IHY65fNZi+wjkAysAOADo0ePfqfy+XyC+K7xkASRJI+FYbhi9YhiDd2ANChcrnMiUaA5PAlcaIudIgdAGxWLpcb73nen6w7AHSN53mfKRQK/8+6A/HFDgA2i4uNAMnknONiXdgsBgBsUj6fP9I5t7d1B4Bu2TOXyx1hHYH4YgDAJ5owYUKNc26adQeA7vM8b8aYMWOy1h2IJwYAfKI33njjeEmjrTsA9EjQ2tr6TesIxBPvD+Ef7LbbbgPWr19fkrSddQuAHnvL87zGQqGwyjoE8cIOAP7B+vXrfyAWfyAthkk61ToC8cMOAD6msbFxG9/3S5IGW7cAqJjVbW1tjYsXL15hHYL4YAcAH+P7/lSx+ANpMzCbzZ5jHYF4YQcAH8nn8zs55xZIqrVuAVBxbeVyeZeFCxeWrEMQD+wA4CMfnjiExR9Ip2wmk7nQOgLxwQ4AJEm5XG53z/PmiqEQSDPned6ehULhz9YhsMeTPSRJnuf9VPw+AGnnSfqpdQTigSd8KJ/Pf07SZ6w7APQ+59z+TU1NB1l3wB4DAHzn3AzrCAB9J4qin4jn/6rHL0CVC4LgaEl7WHcA6FO75fP5f7eOgC0+BFjFmpuba9va2uZL2tm6BUCfWxpFUb5UKm2wDoENdgCqWFtb23fF4g9Uqx193z/JOgJ22AGoUjvvvPOQmpqahZK2sm4BYOb9urq6UfPmzXvfOgR9jx2AKlVTU3OmWPyBarflhg0bTreOgA12AKpQPp8fLqnonOtv3QLA3LpyuZxfuHDha9Yh6FvsAFQh59w0Fn8AH6rPZDJTrSPQ99gBqDL5fD7vnHtZUo11C4DYKEdR9C+lUqnFOgR9hx2AKvPhCUBY/AH8vYzv+9OtI9C32AGoIo2NjeN8339KHHcAn+zTYRg+aR2BvsEOQBXxff+nYvEHsGk8R1QRBoAqEQTBlyTta90BINb2CoLgMOsI9A0GgOqQkXSRdQSARLhkwoQJfE6oCjAAVIEgCL4paRfrDgCJkF++fPlx1hHofbzXk3IjR46s79+/fyhppHULgMR4o1+/frmXXnppjXUIeg87AClXX19/mlj8AXTNP61fv/571hHoXewApFgQBFtLKkkaYt0CIHFWlcvlxoULF75lHYLewQ5AijnnzhWLP4DuGeT7/lnWEeg97ACkVFNTU0MURQsk1Vm3AEisjVEU7VIqlRZah6Dy2AFIKefcdLH4A+iZWs/zfmwdgd7BDkAKBUHwL5KeFwMegJ5zvu+PXbBgwVzrEFQWC0Q6/Yc4tgAqw3POzbCOQOWxSKRMPp+fKOlA6w4A6eGc+2wul+N5JWUYANLFc879h3UEgPTxPI+dxZThYKZILpf7mqQx1h0AUulfcrncUdYRqBw+BJgSzc3NtW1tba9IGmXdAiC1lkRR1FQqlTZYh6Dn2AFIifb29hPF4g+gdzV4nvcd6whUBjsAKZDP5wc550qShlm3AEi9d6IoGlUqlVqtQ9Az7ACkwxli8QfQN7bOZDKnW0eg59gBSLjRo0f/U7lcLkoaYN0CoGqsi6IoKJVKy6xD0H3sACRcuVy+QCz+APpWfSaTOdc6Aj3DDkCC5fP5vHPuZUk11i0Aqk45iqLdSqXSK9Yh6B52ABLMOXexWPwB2Mj4vn+hdQS6jx2AhMrlcnt5nve0OIYADHmet1+hUPhv6w50HTsAyXWJWPwBGHPOXWLdgO5hAEigfD7/Rc/zJlh3AICk/RobG79gHYGuYwBIngyX5gQQJ77v/2TChAl8HilhGAASJp/Pf0NSs3UHAPydpjfeeGOydQS6hveQE6ShoaFfbW1tKGl76xYA+F+Wr169Ord8+fK11iHoHHYAEqS2tvZUsfgDiKfhgwYNmmIdgc5jByAhdt111y03bNhQkjTUugUANuED3/cbFyxY8K51CDrGDkBCbNiw4Vyx+AOIty2iKDrLOgKdww5AAowePXrHcrlckFRn3QIAHdgoaXQYhousQ7B57AAkQLlcvlAs/gCSoVbS+dYR6Bg7ADGXz+d3c879RQxrAJIjiqLoX0ul0l+sQ7BpLCox55y7VBwnAMni+74/3ToCm8cOQIw1Njbu7/v+bOsOAOimfwvD8FHrCHwyXlnGl+f7PhfZAJBkXLQsxhgAYioIgq9IGmfdAQA98K/5fH6SdQQ+GZNZDI0ZMya7atWqVyQ1WrekzeDBg5XP57XTTjtpxIgRGjhwoOrr6yVJ69at06pVq/T6669ryZIlKhQKam1tNS5GT3C8Y2FxNpttamlp2Wgdgo/j6k0xtGrVqu+Ixb8iPM/THnvsoYMOOkjjxo1TEATy/c5tfEVRpEKhoGeeeUYPP/yw/vIXPtAcdxzvWNqpra3teElXWYfg49gBiJnm5uaBbW1tJUnbWrck2YABA/S1r31NX/nKV7TjjjtW5GcuXbpUd9xxh2699VatWbOmIj8TlcHxjr23oyhqLJVKbLHECANAzARB8GNJU607kqpfv3765je/qW984xsaPHhwr9zGypUr9etf/1o33HCDNmzY0Cu3gc7heCfKj8MwvMA6An/DABAjo0aNGpbJZEqSBlm3JNHEiRN17rnnauTIkX1ye6+++qqmTZumJ554ok9uDx/H8U6c1dlsNtfS0vKmdQj+igEgRnK53NWe551o3ZE0tbW1Ov300zV58mST27/99tt10UUXaeNGPuPUFzjeiXZ1GIYnW0fgrxgAYqKpqSmIouhlSVnrliTZZpttdN1116m5udm0Y968eTrhhBP0zjvvmHakHcc78dqdc7sVi8X51iHgPACxUS6Xp4vFv0u23357zZo1y3wxkKRdd91Vt99+uxoaGqxTUovjnQo1nuf92DoCf8UOQAwEQbCnpGfE8ei0kSNH6rbbbtM222xjnfIxb731lr761a/q9ddft05JFY53qrgoivYtlUpPW4dUO3YA4uFisfh32lZbbaUbbrghdouBJA0bNkw33HCDhg4dap2SGhzv1OE05zHBAGAsl8sdIukA646k8H1fl112WcW+690bGhoa9POf/1yZTMY6JfE43qk1PgiCg60jqh0DgC3f87yLrCOSZMqUKdp7772tMzq055576sQT+UJHT3G8U+0SSUxNhth2NpTL5b7hed6vrTuSorm5WXfeeWdiXmmVy2V9+ctf1vz5fOC5OzjeVeEbYRj+p3VEtWIHwEhDQ0M/3/f5NGwn+b6v8847LzGLgSRlMhlNmzat0+eix99wvKvG9JEjR9ZbR1QrflONZLPZKc65Haw7kuKQQw7RHnvsYZ3RZbvttps+97nPWWckDse7aoyor6/nxEBGGAAMNDQ0bOF53pnWHUnheZ6+/e1vW2d020knncSrwi7geFcXz/POaW5u5msUBvgtNVBXV3e2JH7hO2nChAkKgsA6o9tyuZz2228/64zE4HhXnS02btx4hnVENWIA6GNBEIyQxJZXFxxxxBHWCT2WhvvQV9LwWKXhPvQlz/NO2XnnnXlLtI8xAPS9i5xz/a0jkmLIkCGaMGGCdUaPHXDAARo0iIs8doTjXbX6ZbPZC6wjqg0DQB9qamraVdLXrTuSZN9991Vtba11Ro/V1dVpn332sc6IPY539XLOHZvL5Xa37qgmDAB9KIqii8WJL7pkr732sk6omDTdl96SpscoTfelj/ie511oHVFNGAD6SC6XGy/pEOuOpBkzZox1QsWMHTvWOiH2ON5V79B8Ps+p0fsIA0Af4eIXXZfJZFJ1udWGhoZEndimr3G8IUnOOS6O1kcYAPpAPp8/0jkX/xOax8zIkSOVzWatMyqmtrZWw4cPt86ILY43PrRnLpfjaxR9gAGgl02YMKHGOTfNuiOJhg0bZp1QcWm8T5WSxscmjfepL3ieN2PMmDHpmQZjigGgl73xxhvHSxpt3ZFEAwYMsE6ouDTep0pJ42OTxvvUR4LW1tZvWkekHQNAL9ptt90GOOemWnckVX19+q4RwoKwaRxv/D3P836cz+c5mUIvYgDoRevXr/+BpO2sO5Kqra3NOqHiNmzYYJ0QWxxv/C/DJJ1qHZFmDAC9pLGxcRtJP7DuSLI1a9ZYJ1RcGu9TpaTxsUnjfepLzrkf7bTTTttad6QVA0Av8X1/qqTB1h1JtnLlSuuEikvjfaqUND42abxPfWxgNps9xzoirRgAekE+n99JUnKvZxoTS5culXPOOqNinHN69dVXrTNii+ONTThh1KhRjdYRacQA0As+PJFF8k9obmzNmjV65513rDMqZsWKFVq7dq11RmxxvLEJ2UwmwymCewEDQIXl8/l/lfQV6460mDdvnnVCxaTpvvSWND1GabovMXBUY2PjOOuItGEAqDDn3CXiNJYV88wzz1gnVEya7ktvSdNjlKb7EgNeJpPhdOoVxgBQQfl8/nOSPmPdkSZPPfWUdULFpOm+9JY0PUZpui9x4Jzbv6mp6SDrjjRhAKgc3zk3wzoibYrFogqFgnVGj7W0tGjRokXWGbHH8cbmRFH0E7FuVQwPZIUEQXC0pD2sO9Lo7rvvtk7osXvvvdc6ITE43tiM3fL5/L9bR6QF71VXQHNzc21bW9t8STtbt6TRkCFD9NhjjyX2tKqrV6/WxIkT1draap2SCBxvdGBpFEX5UqnEaRZ7iB2ACmhra/uuWPx7zcqVK3XrrbdaZ3TbrFmzWAy6gOONDuzo+/5J1hFpwA5AD+28885DampqFkrayrolzbbaais99NBDGjw4WSdXXLlypQ466CC9//771imJwvFGB96vq6sbNW/ePB7oHmAHoIdqamrOFIt/r3v33Xd1xRVXWGd02c9+9jMWg27geKMDW27YsOF064ikYwegB/L5/HBJRedcf+uWapDJZDRr1iztsUcyPmv5/PPP6+ijj1YURdYpicTxRgfWlcvl/MKFC1+zDkkqdgB6wDk3jcW/75TLZX3/+9/XBx98YJ3SodbWVv3gBz9gMegBjjc6UJ/JZKZaRyQZA0A3BUHQJOlY645q88Ybb+iMM85QuVy2Ttmkcrms0047TcuXL7dOSTyONzpwXGNjY7N1RFIxAHSTc+5SSTXWHdVo9uzZOuuss2J55TjnnKZOnaonnnjCOiU1ON7YjIzv+9OtI5KKAaAbGhsbx3me9wXrjmp2zz336JJLLonVouCc04wZM/Tb3/7WOiV1ON7YjMOCINjPOiKJGAC6wff9n4oPUJq78cYb9aMf/Ujt7e3WKSqXyzrnnHN00003WaekFscbm8FzcjfwgHVREARfknSXdQf+ZuzYsbrsssu07bbbmtz+m2++qdNOO01z5841uf1qw/HGJnwpDMO7rSOShB2ArvEkXWgdgY+bM2eODj/8cD366KN9ftsPP/ywDj/8cBaDPsTxxiZcJF7UdgkPVhcEQXCwpAesO7BpEydO1DnnnKPtt9++V29n6dKluuiii/T444/36u1g8zje+Hue532+UCg8ZN2RFAwAXRAEwSOSDrTuwObV1NTo0EMP1Xe+8x3tvHNlL9Hw2muvaebMmfrtb38b66+mVROON/7OQ2EYft46IikYADqpsbGx2ff9eeIxSwzf9zV27FgddthhOvDAA7t9XvnW1lb94Q9/0N13360///nPnOwlpjjekOScc83FYnG+dUgSsJh1UhAEMyV9y7oD3ZPJZLTLLrtor732UhAE2mmnnTRy5EgNHDhQtbW1kqSNGzdq9erVWrZsmRYvXqxCoaBnn31W8+fP59VfwnC8q5dz7tpisXiidUcSMAB0QkNDQ7/a2tq3JQ20bkHlZbNZSVJbW5txCfoCxzv1WqMoGlYqlTZYh8Qd3wLohJqamgPF4p9abW1tLAZVhOOdeoN93z/AOiIJGAA6wff9w6wbAACd43kez9mdwADQMV/SIdYRAIDOcc4dLta3DvEAdaCpqWmcpO2sOwAAnbZtLpcbax0RdwwAHYiiaG/rBgBA1/i+P866Ie4YADr2L9YBAIAu47m7AwwAHdvdOgAA0DXOud2tG+KO8wBsRmNjY53v+6skZa1bAABdsjGbzQ5qaWnZaB0SV+wAbF6jWPwBIIlqN27cOMo6Is4YADbD87ytrBsAAN3j+/5Q64Y4YwDYDN/3t7BuAAB0TxRFW1g3xBkDwGY454ZYNwAAuocXcZvHALAZzrktrBsAAN3Dc/jmMQBshud5zroBANBtPIdvBgPAZnie94F1AwCge5xzH1g3xBkDwGaUy+WV1g0AgO7hRdzmMQBshu/7H1g3AAC6J4qi960b4owBYDOiKHrPugEA0D2+7zMAbAYDwGbU1dUVJXEaSQBIng2DBg1aaB0RZwwAm/HhOaQXWHcAALrG87yWuXPntll3xBkDQMdesA4AAHRNFEUvWDfEHQNAx16wDgAAdNkL1gFxxwDQgSiKnrFuAAB0jed5z1o3xJ1nHZAAfhAEr0vazjoEANApy8MwHCnOBLhZ7AB0LJJ0n3UEAKBznHP3iMW/QwwAnfDhLxMAIAEymQzP2Z3AANAJbW1tj0paZd0BAOhQayaTecw6IgkYADphyZIl6z3P+411BwCgQ7d8eA4XdIABoPMuF+8pAUCcOefcldYRScEA0EmFQqHgnHvEugMAsEkPFYvF+dYRScEA0AW+719h3QAA+GS+7//cuiFJOA9A13hBEMyT1GwdAgD4mJYwDHcVb9V2GjsAXeMknWsdAQD4OM/zzhGLf5ewA9ANQRA8KWlf6w4AgCTp2TAM9xYDQJewA9ANURT9UPyiAUBc8JzcDQwA3VAqlZ6RdK91BwBAd4dh+KR1RBIxAHST53lnSGq37gCAKlaOoojPZXUTnwHogSAIZkr6lnVHWg0dOlSf+cxntPfeeysIAg0bNkzZbFZr1qzRa6+9ppdfflmPPfaYnn32WZXLZetcVJFMJqO99tpLEydO1D//8z9r++2314ABA9TW1qa33npLYRjq6aef1qOPPqr33nvPOjfNZoZh+G3riKRiAOiBfD4/XFLROdffuiVNtt12W02ZMkWHHXaYamtrO/zfL1u2TDNnztSdd97JIIBelclkNGnSJB1//PEaOXJkh//7jRs36p577tEvf/lLrVixog8Kq8q6crmcX7hw4WvWIUnFANBDQRDMkHSWdUdaTJo0SWeddZYGDBjQ5f9vS0uLvv/972vp0qW9UIZqt+OOO+ryyy9Xc3PXTwOyZs0aXXzxxbrzzjt7oaxqzQjD8BzriCRjAOihnXfeeUhNTc1CSVtZtySZ53k677zzdPTRR/fo56xatUonnXSSnnvuuQqVAdKee+6pq6++WoMGDerRz5k1a5YuvPBCOccH1nvo/bq6ulHz5s173zokyfgQYA8tWrRopaTp1h1Jd/bZZ/d48ZekQYMG6frrr9fee+9dgSpA2meffXT99df3ePGXpKOPPlpnn312Baqqm+d501j8e44BoAKy2exVkhZZdyTV4YcfrsmTJ1fs59XX1+uaa67RuHHjKvYzUZ323ntvXXPNNaqvr6/Yz5w8ebIOP/zwiv28KrSkXC5fYx2RBrwFUCH5fP4Y59zN1h1Js8UWW+jhhx/WFltsUfGfvW7dOp144ol6+umnK/6zkX5jx47VzJkzK7r4/4/W1lYddNBBfEOgGzzPO6ZQKMyy7kgDdgAqpFAo/MbzvOetO5LmhBNO6JXFX/rbTsBee+3VKz8f6TVu3LheW/wlafDgwfr2t/n2Wje8VCgUbrWOSAsGgMqJPM/jzb0uqK+v16RJk3r9Nq677jrtueeevXo7SI9x48bp2muv7bXF/39MmjSp128jbaIoOl1SZN2RFgwAFbRgwYKHJf3RuiMpxo8fr4EDB/b67dTX1+v666/Xpz/96V6/LSTb+PHjdd111/XJwjxw4EB+J7vAOTe7VCo9Yt2RJgwAFeacY0LtpL58Vf4/bwccdNBBfXabSJbPf/7zuvrqq9WvX78+u03enuo0l8lkfmgdkTYMABVWLBZfkHSHdUcSBEHQp7eXzWZ1+eWX64gjjujT20X8HXnkkbrsssuUzWb79Hb7+m8gwW5bsGDBXOuItGEA6AUffhZgg3VH3A0dOrTPbzOTyWjGjBk67rjj+vy2EU9HH320LrzwQmUymT6/7S233LLPbzOB2srl8lTriDRiAOgFhUJhsaTrrTvirq9fbf0Pz/N05pln6uSTTza5fcTHKaecoqlTp8r3bZ4KO3Oti2rned41CxcuLFl3pBEDQO+ZJqnVOiLOWlttH55TTjlFF110kckrP9iqqanRjBkzzIdA67+BBFi9cePGGdYRacUA0EvCMHzH87yfWnfE2ZIlS6wTNGnSJP3qV7/qk28jIB769++va665Rl/+8petU2LxNxBnzrlLFy9ezGUUewkDQC+qq6v7maQ3rDviat68edYJkv56rvebb75Zw4YNs05BL9tuu+102223afz48dYpkuLzNxBTb/m+/3PriDRjAOhFL7300hrn3DTrjrh67LHHrBM+sssuu+j2229XLpezTkEvyefzuv3225XP561TPhKnv4G4cc5NLRQKq6w70owBoJcVi8WZkuZbd8TRq6++qqeeeso64yPDhw/XHXfcoQMPPNA6BRU2ceJE/eY3v9F2221nnfKR//7v/9arr75qnRFX4eDBg2+wjkg7BoDeV3bOnWcdEVfXXBOvi3r1799fv/jFL3TSSSfJ87hWVtJ5nqdTTjlF11xzTew+53HttddaJ8SWc+6suXPntll3pB0DQB8oFou/kxSfl7ox8txzz+m+++6zzvgY3/f1ve99T7/4xS/Uv39/6xx004ABA3TVVVfp5JNPjt0wd9999+m5556zzoir54rF4n9ZR1SDeP1VpFgQBJ+W9Lh1RxwNHDhQv/3tb7XTTjtZp/yDYrGok046ia3ahNlxxx111VVXxfIzHYsXL9aRRx6p1atXW6fEkud5BxQKBT4c0QfYAegjYRg+Iel+6444Wr16tY4//ni9+eab1in/IJfL6a677uIaAgly8MEH66677orl4v/mm2/q+OOPZ/HfBM/z7mPx7zvsAPShXC432vO8lyTVWLfE0YgRI3TzzTdrxIgR1imf6J577tH555+vdevWWafgE9TV1emHP/yhJk+ebJ3yid58801NnjxZS5cutU6Jq3Imk9l9/vz5L1uHVAsGgD6Wz+dvcM5xIvpN2HHHHXXzzTdr2223tU75RMViUd///vdVLBatU/B3dtppJ11xxRVqamqyTvlELP4dc87dUCwWv2ndUU14C6CPOefO8zxvrXVHXC1dulRf//rXtWJFPE/+lcvldPvtt3NFwRiZNGmS7rrrrtgu/itWrGDx79j6crn8Y+uIasMOgIFcLnep53k/su6Is7jvBEjS448/rnPOOUdvvfWWdUpV2nrrrXXhhRfqgAMOsE7ZpHfeeUeTJ0/WwoULrVPi7tIwDM+0jqg27AAYaGtru1jSu9YdcbZ06VIde+yxsV5cx48fr3vvvVef+9znrFOqziGHHKIHH3ww1ov/ihUr9O///u8s/h17P5vN/sQ6ohqxA2Akl8v90PO8/7DuiLsddthBN954Y2w/GPg/HnjgAU2fPl3vvstc15u23nprnXfeebEful577TUdd9xxeu2116xTkuCHYRheZh1RjRgAjDQ0NPSrq6srOOd2sG6Ju2222Ua//vWvY/m1rr/X2tqqX/7yl5o1a5bK5bJ1Tqp4nqfDDjtMZ511lrbYYgvrnM1atGiRjjvuuFh+rTWGXl+7dm1u2bJlfLXGAAOAoSAIjpV0o3VHEgwZMkS/+tWvtNtuu1mndKilpUXnn38+V3qrkKamJl1wwQXaY489rFM61NLSom9961t67733rFOS4tgwDG+yjqhWDAC2/CAI5kra3TokCQYNGqTrrrtOY8aMsU7pULlc1i233KIrr7xSra2t1jmJNGTIEH33u9/V0UcfrUwmY53ToTlz5uiEE07gJD+dNy8Mw90lRdYh1YoPAdqKJJ1jHZEUq1at0je/+U098cQT1ikdymQyOvbYY/Xoo4/q+OOPV11dnXVSYtTU1Oioo47SQw89pMmTJydi8X/88cc5w1/XnSEWf1PsAMRAEASPSorvx5ljJpvN6uKLL9YXvvAF65ROW7ZsmS677DL9/ve/l3POOieWPM/TwQcfrNNOO00jR460zum0u+++W+eee67a2rh4XRc8Hobh/tYR1Y4BIAaCIBgr6VlxPDrN8zydeuqpOuGEE6xTuuSVV17Rtddeqz/84Q+KIl78SH+9+uKBBx6oE088UaNHj7bO6ZKrr75av/jFLxjqusZFUbRvqVR62jqk2rHgxEQQBHdImmTdkTRf/vKXNW3aNNXUJOvyCqVSSTNnztR9991Xtd8Y8H1fn/3sZzVlyhQ1NjZa53RJuVzWtGnTdNttt1mnJNEdYRgeZR0BBoDYCIJgZ0nzJdVatyTN/vvvryuuuEL9+/e3TumypUuX6qabbtLdd99dNe8fDxo0SF/60pf09a9/XTvskLxvwa5evVrf+9739OSTT1qnJFFbJpNpnj9/PhfTiAEGgBgJguAqSSdZdyRREASaOXOmtttuO+uUblmzZo3uv/9+3XLLLQrD0DqnVzQ0NOjoo4/WkUcemchhTZLefvttffvb39Yrr7xinZJUV4Vh+F3rCPwVA0CMNDY2buP7/kJJg6xbkuif/umfdNVVV6m5udk6pducc5ozZ47uuecePfLII4n/CuHgwYN10EEH6bDDDtPYsWOtc3rkxRdf1He/+91Yn5465lZns9lcS0sLZ0iKCQaAmAmC4AJJ51t3JFW/fv104YUX6otf/KJ1So9t3LhRs2fP1r333qsnn3xS69Yl42Rp9fX1Gj9+vL74xS9q/Pjxqq1N/rta//Vf/6Xzzz9fGzZssE5JsgvCMOSKfzHCABAzzc3NA9va2oqSkrmXHRNHHXWUpk6dmrgPB27Khg0bNHfuXD311FP64x//qMWLF1snfcyIESO03377aZ999tH48eMTu8X/v5XLZV1++eWaOXOmdUrSve153qhCobDKOgR/wwAQQ0EQnCzpSuuOpNtvv/30s5/9TEOGDLFOqbjFixfr+eef1/PPP68XXnhBCxcu7LOvovm+r1GjRmn33XfXHnvsoTFjxqihoaFPbrsvffDBBzr11FP19NN8W60CTg7D8GrrCHwcA0AMjRkzJtva2trieV68r36TADvssIOuvPJK5fN565Re1draqgULFmjhwoUf/VuyZIneeecdbdy4sVs/s7a2Vttss40aGho0atSoj/41NTVp0KB0f0xl/vz5mjJlClfzq4xF2Wx2dEtLS/d+EdFrGABiKp/Pf8U5d7t1Rxr069dPZ599to46qjq/evzBBx/o7bff1nvvvadVq1apvb1da9asUXt7u6S/nlmxf//+qqmp0aBBgzR06FANGzYslTsnnXHrrbfq4osv5v3+CvE87yuFQuFO6w78IwaA+PKCIHhK0jjrkLT47Gc/q+nTp2vw4MHWKYih1atXa+rUqXrggQesU9JkThiGe0niVIkxxMWA4stFUXSmdUSaPPLIIzr88MP14osvWqcgZlpaWnTEEUew+FfeWWLxjy0GgBgrlUp/kvR76440ef3113XMMcfolltu4fztkHNO//mf/6mjjjpKS5cutc5JmwfDMHzUOgKbxlsAMdfU1LRrFEUviGGt4vbbbz9Nnz49sWcPRM+8/fbbOvfcczV79mzrlDSKoij611Kp9BfrEGwai0rMLViwYJ6kW6w70ujJJ5/UoYceqttv57OW1eahhx7SIYccwuLfe25m8Y8/dgASIAiCEZKKkuqtW9Jq//331/Tp07XNNttYp6AXvfvuuzr//PP1hz/8wTolzda3t7fnFy1a9Kp1CDaPHYAECMPwdUmcRKMX/elPf9Jhhx2mRx55xDoFveThhx/WoYceyuLfyzzPu5LFPxnYAUiIXXfddcsNGzaUJA21bkm7iRMn6rzzztOIESOsU1ABb775pmbMmKGHH37YOqUafOD7fuOCBQvetQ5Bx9gBSIh58+a973neT6w7qsFjjz2mgw8+WFdeeaXa2tqsc9BN7e3tuummm/T5z3+exb+PeJ53MYt/crADkCANDQ39amtrQ0nbW7dUi4aGBl1wwQXae++9rVPQBXPmzNGPf/xjFYtF65Rq8vrq1auD5cuXr7UOQecwACRMPp//P865/2vdUU08z9MXv/hFnXrqqRo+fLh1DjZj+fLluuyyy/TAAw9wnoc+5pz7P8Vi8dfWHeg8BoDkyQRB8KKkZuuQapPNZvW1r31NU6ZM4XTCMbN27VrdcMMNuv766zmHv40Fw4cP33X27Nnt1iHoPAaABGpsbPyC7/v3WndUqyFDhuj444/Xscceq9raWuucqtbe3q7f/e53+vnPf6533+WtZyvOuS8Ui8X7rTvQNQwACRUEwf+TNNG6o5rtuOOOmjJlig4++GBlMhnrnKpSLpf1wAMP6Je//KVefZVvnBl7IgzD8dYR6DoGgIQKgmBPSc+IY2hu5MiROvbYY/XVr36VHYFe1t7ergceeEBXX321lixZYp0DSb7v77tgwYKnrDvQdSweCRYEwe8kHWHdgb8aPny4jjvuOH3lK19Rv379rHNSpa2tTQ8++KCuvPJKXvHHiOd5vysUCkdad6B7GAASrKmpKYii6GVJWesW/M2wYcN0zDHHaNKkSRo6lPM29cS7776rO+64Q7NmzdLbb79tnYOPKzvndi0Wi/OtQ9A9DAAJl8/nr3XOfce6A/8om83qM5/5jI499lh96lOfss5JlJaWFt1+++265557tH79euscfALn3LXFYvFE6w50HwNAwo0aNWpYJpMpSRpk3YJN22233XTMMcfooIMO4u2BTVi3bp1+//vfa9asWXr55Zetc7B5azKZTG7+/PlvWIeg+xgAUiCfz1/onDvXugMd69evnyZMmKDDDz9cn/70p1VTU2OdZKpcLuvFF1/U3Xffrfvvv19r1qyxTkInOOcuLBaLU6070DMMACnQ3Nw8sK2trSRpW+sWdN7WW2+tgw8+WF/4whe06667yvOq48/ROacXXnhB999/vx588EG999571knomneiKBpVKpVarUPQM9XxjFMFcrncKZ7n/dy6A90zdOhQjR8/XhMnTtS+++6rQYPS9Y7OunXr9Mwzz+ixxx7T7NmztWLFCuskdJNz7pRisfhL6w70HANASowZMya7atWq+ZJGWbegZ7LZrMaOHav9999fY8eOVVNTU+JONFQulzV//nzNmTNHf/rTn/TnP/+ZKyumw+IoikaXSiXOt5wCDAApksvlvuZ53m+sO1BZ9fX12mWXXdTc3KwxY8Zor7320pZbbmmd9TGrV6/WSy+9pOeff14tLS2aM2eOVq1aZZ2FyvtaGIa3WUegMhgA0sULgmCOpDHWIehdgwcPVi6XU2Nj40f/giDQ1ltv3au329raqtdee02lUknFYlELFy5UsVjU66+/riiKevW2Ye7FMAw/JYkDnRIMACnT1NQ0IYqix6w7YKO+vl7bbbedttpqK2277bYf/XfQoEGqqanRgAEDlMlkNGDAANXU1Mg5p3K5rDVr1nz03/b2drW2tuqtt97SO++889F/V6xYoXXr1lnfRdg5MAzDP1pHoHIYAFIon88/7Jz7rHUHgHRwzj1cLBY/Z92ByvKtA1B5zrkfiW06AJUROefOto5A5TEApFAYhi8652617gCQCr8plUrPW0eg8hgAUiqTyZwria/qAOiJjZLOt45A72AASKkFCxYscc5dY90BINGuCsNwkXUEegcDQIr169dvmqT3rTsAJNJK3/enW0eg9zAApNi8efPel/RT6w4AiXTpggUL3rWOQO9hAEi5tWvXXi5pmXUHgERZvnr1aq4tknIMACm3bNmydZKmWXcASJTzly9fvtY6Ar2LAaAKhGF4g6RXrDsAJEJh+PDhN1pHoPcxAFSHsqRzrCMAxJ/neWfMnj273boDvY9TAVeRIAielLSvdQeA2Ho2DMO9JTnrEPQ+dgCqSBRFPxR/2AA2jeeIKsIAUEVKpdIzku617gAQS3eHYfikdQT6DgNAlfE87wxJvL8H4O+Voyjic0JVhgGgyhQKhYKkG607AMTKDaVSiW8KVRkGgCrked75nufxHV8AkrQuiiLOFVKFGACqUKFQWO6c4yxfACTp8lKpxNlCqxADQJVqb2+/VBLn+Qaq2/t1dXVcL6RKMQBUqUWLFq2UxJW+gCrmed60Dy8ahirEAFDFstnsVZK41jdQnZaUy+VrrCNghwGgirW0tGz0PO986w4Afc/zvHNLpdIG6w7Y4VTA8PP5/Bzn3KesQwD0mZfCMNxDUmQdAjvsACDyPO9s6wgAfSeKotPF4l/12AGAJCkIgj9I+jfrDgC9yzk3u1gsTrTugD12ACBJcs7xigBIP5fJZH5oHYF4YACAJKlYLL4g6Q7rDgC96rYFCxbMtY5APDAA4CMffhaATwUD6dQWRdF51hGIDwYAfKRQKCyWdL11B4DK8zzvmlKptNC6A/HBAID/bZqkVusIABW1euPGjTOsIxAvDAD4mDAM3/E8j3ODAyninLt08eLFK6w7EC8MAPgHdXV1P5P0hnUHgIp4y/d9rv6Jf8AAgH/w0ksvrXHOcX1wIAWcc1MLhcIq6w7EDwMAPlGxWJwpab51B4AeCQcPHnyDdQTiiQEAm1J2zvGVISDBnHNnzZ07t826A/HEqYCxWUEQ/Lekfaw7AHTZc2EYjpPkrEMQT+wAoCNnWgcA6DrP884Uiz82gwEAmxWG4ROS7rfuANB5nufdVygUHrPuQLwxAKAzTpfUbh0BoFPK5XL5LOsIxB8DADoUhuECz/Nutu4A0DHn3H+WSqUW6w7EHwMAOsU5d57neWutOwBs1vooii6wjkAyMACgU8IwfD2KoiutOwBs1s8XLlz4mnUEkoEBAJ3W1tZ2saR3rTsAfKL3s9nsT6wjkBwMAOi0JUuWfOCcu8S6A8Anmt7S0vKedQSSgwEAXdLW1nal53mvWncA+JjX165de7V1BJKFAQBdsmTJkvXOuanWHQA+5uxly5ats45AsnAqYHSHHwTBXEm7W4cA0LwwDHeXFFmHIFnYAUB3RJLOsY4AIEk6Qyz+6AZ2ANBtQRA8KukA6w6gij0ehuH+1hFIJnYA0BNcbASw46Io4mJd6DYGAHRbGIZzJP3WugOoUneWSqWnrSOQXAwA6KkzJW20jgCqTFsmkznXOgLJxgCAHgnDcJGkX1l3AFXm+vnz5xetI5BsDADosQ8vPrLKugOoEquz2exF1hFIPgYA9FipVHpb0s+sO4Aq8dOWlpY3rSOQfAwAqIhsNvtTSTwpAb3rbc/zGLZREQwAqIiWlpbVzrkLrDuANHPOnVcoFHi7DRXBiYBQSX4+n3/SObe3dQiQQnPCMBwnzvqHCmEHAJUUeZ73HUlt1iFAyrRHUfQdsfijghgAUFELFiyYJ+lK6w4gTTzPu6JUKv3FugPpwgCAivM873xJoXUHkBIL6urqLrCOQPrwGQD0inw+n3fOPStpiHULkGCroigaVyqVXrEOQfqwA4BeUSgUCp7nHSsuFgR0l3POHcfij97CAIBeUygU7vE8b7p1B5BQ04rF4u+sI5BevAWAXpfP5y90znHhEqCTPM/7j0Kh8CPrDqQbAwD6RD6fP8M5d4l1B5AAl4ZheKZ1BNKPAQB9JpfLne553qXi9w74JJGkH4VheJl1CKoDT8ToU0EQHCzpZklDrVuAGHlX0tfDMPy9dQiqBx8CRJ8Kw/DBTCbzz865e61bgDhwzj1cLpf3YPFHX2MHAGaCIPiqpIslNRinABYWe553ZqFQuMM6BNWJAQCmGhoa+tXV1R3nnPuhpJ2te4A+UHLO/dQ5d2OpVNpgHYPqxQCAuMjk8/kDnXPfkHSIpIHGPUAlrZJ0fxRFN5ZKpT+Ki/ogBhgAEDuNjY11kvb3PG9P3/d3d87tIWkn8fuKZHD66/b+X6IoekHSs865x3m1j7jhCRWJsPPOOw/xfX+EpCGZTGaIc26IuM4A4mGl53kry+XySkkroyh6fdGiRSutowAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA0v8H9lspIYhRrYQAAAAASUVORK5CYII=',
  pdf: { w: 512, h: 512, mask: 'eNrtnD2S5SoMhU05cMgSWIqXZpbGUlgCIYGLO1k/gyWkW2oNVfN0sunrz2MDxyDx8/mYTCaTyWQymUwmk8lkMplMJpPJxNQGio0XmPdcPsH8Lnt89gvcGH/y+IrxQVR87AJMGM8swIjxTlb83AoQ8g3nL1H1MxtAxfnwN/iC8/5v8BnnD1HzZTZgKR9x3v0NfttkBhDybcZf+vw94099vs74oM+XGe9F9mMZUMqnGb/r83HGO31+22QGFPJtzl/a/D3nT22+zvkgsh/DgFI+z/lDm09zftfm45x32vy2yQwo5BvFXyL7kAaS8pXigy5fKN7r8pniD10+Ufyuy0eKd7r8tokM2Gj+0uRvmj81+UrzQZMvNO81+UzzhyafaH4X2YcwkJTfNpkBhXzj8Jcef3P4U4+vHD7o8YXDez0+c/hDZL+pAaV85PBOj982mQGFfOPxlxb/sJ8brBAiw4D385rU1/nN4OuzjurguUgbsDzbeBteOdMGKt0lQ5UVms/dK6a+yd+0AXNXRbm3bKP51DWxMnwyaAOmziJ1+ORFku+vGGs8kQaM3Ru2ocVmkh9qaHBcIQ0o5NvQQmP/wJUyoJS/B4elvsJuyoCVyweKv/rmfICvN7EfwXsdPg8VXIbrKQNK+cTldx0+cnmnw29cflPhG5+/iN6P4k8NvvL5oMEXPu8JnvAvzGc+f2jwaeN+P2EDSvm4cfsP2ICvEGe4vBBD2FeIgvafIN/GEAXt/2EDtjHEQMcfMH+PIQI6/oENKOXrOERHx3+wAesYI6PjT5gv4++xf59KxKBliDHx8TfM5yFGw8f/sAHzEOPk/vpGxcBpCLKHmK1QMSwr9lXk4ze8+/f47SsZb7zx/xL/f//+re5/pHz+hj9+ny/f8P73+foNH36fv7/hz9/n2zc8Mf6/IKYRKfBn60xQk03c+OeAGoN/ttB5/Bagygx9enxmwBOqjOcfd4pvUJETfJe9hr7YjRt/Q19DRybQuvxsgr443PwD9DU5SL4+H7VAjo+8/IuD3BxI/n7yDXJM5OWfHNQdf0i+dXwEOqw4T2B31yagw4i8/J8DuoODwUdk9uQ1g+IYfAU+uASfnsXT3tXXuPnf612BHwafu+qNr+q7ufnv8KrAvSuSg8jf+1cFeCifiPLHqwJC93yemL/YX/1Zn0Ci5j/ca0Dbt49Azd+MA8Lhhic1fzTmyw7g5xl/DgXo+8e7qPmzAOXfqvb82zB/OE440vOHwwxnnt6OnD/974XDhzd/mvoSbvC/cD7DCeQxfcyYfw7PEvfD+PLgzZ///Jcn+CM1f/9TZA5+OGr9wM8f/Fi4gbF+4dEiP6zZl4G/fv5yvoanJ2P9xknfe8p7cnaFGsLi4RVn/cs+CQ9Z63fwW/PW/1xo0TjW+qWARle89U8eLf6dtX5rR+98sNaPObRkmOvPLiy48rz1c4H1A8577MECb/3gjiUnuOsPseTUyVw/eSL35a6/9Ehu4WKuH92R3Ax7/ekFh+YzPoJJhkqkrhB+Bx9/yifwSanUE5ZE8lBm54v1zw7K7E35AkQNlUwd4Umo6x3JTfn6DvsYqaOvklBTfvX6/9X7H6T7N5bvPyGzwMr7b8gssPL+o9X7r1bvP1u9/066f3D1/sfl+z+TyH5yPovsJ+dX73+W7t9evf989f771ecPLD9/IYnsJ+ezyH5yXnp+yOrzT1af/7L6/JvV5/8sP/8oiew35VnnT2Uhv/r8rdXnj0nPT5Oe37b6/Dnx+XlZ1Pzl5wdKzy+Unp8oPb9RfH6k9PxK6fmZJpPJZDKZTCaTyWQymUwmk8lkMv0BF0aVng==', ink: [0.1406, 0.1738, 0.7188, 0.6523] },
};

/*! Sortable 1.15.7 - MIT | git://github.com/SortableJS/Sortable.git */
!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?module.exports=e():"function"==typeof define&&define.amd?define(e):(t=t||self).Sortable=e()}(this,function(){"use strict";function o(t,e){(null==e||e>t.length)&&(e=t.length);for(var n=0,o=Array(e);n<e;n++)o[n]=t[n];return o}function i(t,e,n){return(e=function(t){t=function(t,e){if("object"!=typeof t||!t)return t;var n=t[Symbol.toPrimitive];if(void 0===n)return("string"===e?String:Number)(t);e=n.call(t,e||"default");if("object"!=typeof e)return e;throw new TypeError("@@toPrimitive must return a primitive value.")}(t,"string");return"symbol"==typeof t?t:t+""}(e))in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function a(){return(a=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n,o=arguments[e];for(n in o)!{}.hasOwnProperty.call(o,n)||(t[n]=o[n])}return t}).apply(null,arguments)}function r(e,t){var n,o=Object.keys(e);return Object.getOwnPropertySymbols&&(n=Object.getOwnPropertySymbols(e),t&&(n=n.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),o.push.apply(o,n)),o}function I(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?r(Object(n),!0).forEach(function(t){i(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):r(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function l(t,e){if(null==t)return{};var n,o=function(t,e){if(null==t)return{};var n,o={};for(n in t)if({}.hasOwnProperty.call(t,n)){if(-1!==e.indexOf(n))continue;o[n]=t[n]}return o}(t,e);if(Object.getOwnPropertySymbols)for(var i=Object.getOwnPropertySymbols(t),r=0;r<i.length;r++)n=i[r],-1===e.indexOf(n)&&{}.propertyIsEnumerable.call(t,n)&&(o[n]=t[n]);return o}function e(t){return function(t){if(Array.isArray(t))return o(t)}(t)||function(t){if("undefined"!=typeof Symbol&&null!=t[Symbol.iterator]||null!=t["@@iterator"])return Array.from(t)}(t)||function(t,e){if(t){if("string"==typeof t)return o(t,e);var n={}.toString.call(t).slice(8,-1);return"Map"===(n="Object"===n&&t.constructor?t.constructor.name:n)||"Set"===n?Array.from(t):"Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?o(t,e):void 0}}(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function s(t){return(s="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(t){return typeof t}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t})(t)}function t(t){if("undefined"!=typeof window&&window.navigator)return!!navigator.userAgent.match(t)}var y=t(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i),w=t(/Edge/i),c=t(/firefox/i),u=t(/safari/i)&&!t(/chrome/i)&&!t(/android/i),d=t(/iP(ad|od|hone)/i),n=t(/chrome/i)&&t(/android/i),h={capture:!1,passive:!1};function f(t,e,n){t.addEventListener(e,n,!y&&h)}function p(t,e,n){t.removeEventListener(e,n,!y&&h)}function g(t,e){if(e&&(">"===e[0]&&(e=e.substring(1)),t))try{if(t.matches)return t.matches(e);if(t.msMatchesSelector)return t.msMatchesSelector(e);if(t.webkitMatchesSelector)return t.webkitMatchesSelector(e)}catch(t){return}}function m(t){return t.host&&t!==document&&t.host.nodeType&&t.host!==t?t.host:t.parentNode}function P(t,e,n,o){if(t){n=n||document;do{if(null!=e&&(">"!==e[0]||t.parentNode===n)&&g(t,e)||o&&t===n)return t}while(t!==n&&(t=m(t)))}return null}var v,b=/\s+/g;function k(t,e,n){var o;t&&e&&(t.classList?t.classList[n?"add":"remove"](e):(o=(" "+t.className+" ").replace(b," ").replace(" "+e+" "," "),t.className=(o+(n?" "+e:"")).replace(b," ")))}function R(t,e,n){var o=t&&t.style;if(o){if(void 0===n)return document.defaultView&&document.defaultView.getComputedStyle?n=document.defaultView.getComputedStyle(t,""):t.currentStyle&&(n=t.currentStyle),void 0===e?n:n[e];o[e=!(e in o||-1!==e.indexOf("webkit"))?"-webkit-"+e:e]=n+("string"==typeof n?"":"px")}}function D(t,e){var n="";if("string"==typeof t)n=t;else do{var o=R(t,"transform")}while(o&&"none"!==o&&(n=o+" "+n),!e&&(t=t.parentNode));var i=window.DOMMatrix||window.WebKitCSSMatrix||window.CSSMatrix||window.MSCSSMatrix;return i&&new i(n)}function E(t,e,n){if(t){var o=t.getElementsByTagName(e),i=0,r=o.length;if(n)for(;i<r;i++)n(o[i],i);return o}return[]}function O(){var t=document.scrollingElement;return t||document.documentElement}function X(t,e,n,o,i){if(t.getBoundingClientRect||t===window){var r,a,l,s,c,u,d=t!==window&&t.parentNode&&t!==O()?(a=(r=t.getBoundingClientRect()).top,l=r.left,s=r.bottom,c=r.right,u=r.height,r.width):(l=a=0,s=window.innerHeight,c=window.innerWidth,u=window.innerHeight,window.innerWidth);if((e||n)&&t!==window&&(i=i||t.parentNode,!y))do{if(i&&i.getBoundingClientRect&&("none"!==R(i,"transform")||n&&"static"!==R(i,"position"))){var h=i.getBoundingClientRect();a-=h.top+parseInt(R(i,"border-top-width")),l-=h.left+parseInt(R(i,"border-left-width")),s=a+r.height,c=l+r.width;break}}while(i=i.parentNode);return o&&t!==window&&(o=(e=D(i||t))&&e.a,t=e&&e.d,e&&(s=(a/=t)+(u/=t),c=(l/=o)+(d/=o))),{top:a,left:l,bottom:s,right:c,width:d,height:u}}}function Y(t,e,n){for(var o=M(t,!0),i=X(t)[e];o;){var r=X(o)[n];if(!("top"===n||"left"===n?r<=i:i<=r))return o;if(o===O())break;o=M(o,!1)}return!1}function B(t,e,n,o){for(var i=0,r=0,a=t.children;r<a.length;){if("none"!==a[r].style.display&&a[r]!==Ht.ghost&&(o||a[r]!==Ht.dragged)&&P(a[r],n.draggable,t,!1)){if(i===e)return a[r];i++}r++}return null}function F(t,e){for(var n=t.lastElementChild;n&&(n===Ht.ghost||"none"===R(n,"display")||e&&!g(n,e));)n=n.previousElementSibling;return n||null}function j(t,e){var n=0;if(!t||!t.parentNode)return-1;for(;t=t.previousElementSibling;)"TEMPLATE"===t.nodeName.toUpperCase()||t===Ht.clone||e&&!g(t,e)||n++;return n}function S(t){var e=0,n=0,o=O();if(t)do{var i=D(t),r=i.a,i=i.d}while(e+=t.scrollLeft*r,n+=t.scrollTop*i,t!==o&&(t=t.parentNode));return[e,n]}function M(t,e){if(!t||!t.getBoundingClientRect)return O();var n=t,o=!1;do{if(n.clientWidth<n.scrollWidth||n.clientHeight<n.scrollHeight){var i=R(n);if(n.clientWidth<n.scrollWidth&&("auto"==i.overflowX||"scroll"==i.overflowX)||n.clientHeight<n.scrollHeight&&("auto"==i.overflowY||"scroll"==i.overflowY)){if(!n.getBoundingClientRect||n===document.body)return O();if(o||e)return n;o=!0}}}while(n=n.parentNode);return O()}function _(t,e){return Math.round(t.top)===Math.round(e.top)&&Math.round(t.left)===Math.round(e.left)&&Math.round(t.height)===Math.round(e.height)&&Math.round(t.width)===Math.round(e.width)}function C(e,n){return function(){var t;v||(1===(t=arguments).length?e.call(this,t[0]):e.apply(this,t),v=setTimeout(function(){v=void 0},n))}}function H(t,e,n){t.scrollLeft+=e,t.scrollTop+=n}function T(t){var e=window.Polymer,n=window.jQuery||window.Zepto;return e&&e.dom?e.dom(t).cloneNode(!0):n?n(t).clone(!0)[0]:t.cloneNode(!0)}function x(t,e){R(t,"position","absolute"),R(t,"top",e.top),R(t,"left",e.left),R(t,"width",e.width),R(t,"height",e.height)}function A(t){R(t,"position",""),R(t,"top",""),R(t,"left",""),R(t,"width",""),R(t,"height","")}function L(n,o,i){var r={};return Array.from(n.children).forEach(function(t){var e;P(t,o.draggable,n,!1)&&!t.animated&&t!==i&&(e=X(t),r.left=Math.min(null!==(t=r.left)&&void 0!==t?t:1/0,e.left),r.top=Math.min(null!==(t=r.top)&&void 0!==t?t:1/0,e.top),r.right=Math.max(null!==(t=r.right)&&void 0!==t?t:-1/0,e.right),r.bottom=Math.max(null!==(t=r.bottom)&&void 0!==t?t:-1/0,e.bottom))}),r.width=r.right-r.left,r.height=r.bottom-r.top,r.x=r.left,r.y=r.top,r}var K="Sortable"+(new Date).getTime();function N(){var e,o=[];return{captureAnimationState:function(){o=[],this.options.animation&&[].slice.call(this.el.children).forEach(function(t){var e,n;"none"!==R(t,"display")&&t!==Ht.ghost&&(o.push({target:t,rect:X(t)}),e=I({},o[o.length-1].rect),!t.thisAnimationDuration||(n=D(t,!0))&&(e.top-=n.f,e.left-=n.e),t.fromRect=e)})},addAnimationState:function(t){o.push(t)},removeAnimationState:function(t){o.splice(function(t,e){for(var n in t)if(t.hasOwnProperty(n))for(var o in e)if(e.hasOwnProperty(o)&&e[o]===t[n][o])return Number(n);return-1}(o,{target:t}),1)},animateAll:function(t){var c=this;if(!this.options.animation)return clearTimeout(e),void("function"==typeof t&&t());var u=!1,d=0;o.forEach(function(t){var e=0,n=t.target,o=n.fromRect,i=X(n),r=n.prevFromRect,a=n.prevToRect,l=t.rect,s=D(n,!0);s&&(i.top-=s.f,i.left-=s.e),n.toRect=i,n.thisAnimationDuration&&_(r,i)&&!_(o,i)&&(l.top-i.top)/(l.left-i.left)==(o.top-i.top)/(o.left-i.left)&&(t=l,s=r,r=a,a=c.options,e=Math.sqrt(Math.pow(s.top-t.top,2)+Math.pow(s.left-t.left,2))/Math.sqrt(Math.pow(s.top-r.top,2)+Math.pow(s.left-r.left,2))*a.animation),_(i,o)||(n.prevFromRect=o,n.prevToRect=i,e=e||c.options.animation,c.animate(n,l,i,e)),e&&(u=!0,d=Math.max(d,e),clearTimeout(n.animationResetTimer),n.animationResetTimer=setTimeout(function(){n.animationTime=0,n.prevFromRect=null,n.fromRect=null,n.prevToRect=null,n.thisAnimationDuration=null},e),n.thisAnimationDuration=e)}),clearTimeout(e),u?e=setTimeout(function(){"function"==typeof t&&t()},d):"function"==typeof t&&t(),o=[]},animate:function(t,e,n,o){var i,r;o&&(R(t,"transition",""),R(t,"transform",""),i=(r=D(this.el))&&r.a,r=r&&r.d,i=(e.left-n.left)/(i||1),r=(e.top-n.top)/(r||1),t.animatingX=!!i,t.animatingY=!!r,R(t,"transform","translate3d("+i+"px,"+r+"px,0)"),this.forRepaintDummy=t.offsetWidth,R(t,"transition","transform "+o+"ms"+(this.options.easing?" "+this.options.easing:"")),R(t,"transform","translate3d(0,0,0)"),"number"==typeof t.animated&&clearTimeout(t.animated),t.animated=setTimeout(function(){R(t,"transition",""),R(t,"transform",""),t.animated=!1,t.animatingX=!1,t.animatingY=!1},o))}}}var W=[],z={initializeByDefault:!0},G={mount:function(e){for(var t in z)!z.hasOwnProperty(t)||t in e||(e[t]=z[t]);W.forEach(function(t){if(t.pluginName===e.pluginName)throw"Sortable: Cannot mount plugin ".concat(e.pluginName," more than once")}),W.push(e)},pluginEvent:function(e,n,o){var t=this;this.eventCanceled=!1,o.cancel=function(){t.eventCanceled=!0};var i=e+"Global";W.forEach(function(t){n[t.pluginName]&&(n[t.pluginName][i]&&n[t.pluginName][i](I({sortable:n},o)),n.options[t.pluginName]&&n[t.pluginName][e]&&n[t.pluginName][e](I({sortable:n},o)))})},initializePlugins:function(n,o,i,t){for(var e in W.forEach(function(t){var e=t.pluginName;(n.options[e]||t.initializeByDefault)&&((t=new t(n,o,n.options)).sortable=n,t.options=n.options,n[e]=t,a(i,t.defaults))}),n.options){var r;n.options.hasOwnProperty(e)&&(void 0!==(r=this.modifyOption(n,e,n.options[e]))&&(n.options[e]=r))}},getEventProperties:function(e,n){var o={};return W.forEach(function(t){"function"==typeof t.eventProperties&&a(o,t.eventProperties.call(n[t.pluginName],e))}),o},modifyOption:function(e,n,o){var i;return W.forEach(function(t){e[t.pluginName]&&t.optionListeners&&"function"==typeof t.optionListeners[n]&&(i=t.optionListeners[n].call(e[t.pluginName],o))}),i}};function U(t){var e=t.sortable,n=t.rootEl,o=t.name,i=t.targetEl,r=t.cloneEl,a=t.toEl,l=t.fromEl,s=t.oldIndex,c=t.newIndex,u=t.oldDraggableIndex,d=t.newDraggableIndex,h=t.originalEvent,f=t.putSortable,p=t.extraEventProperties;if(e=e||n&&n[K]){var g,m=e.options,t="on"+o.charAt(0).toUpperCase()+o.substr(1);!window.CustomEvent||y||w?(g=document.createEvent("Event")).initEvent(o,!0,!0):g=new CustomEvent(o,{bubbles:!0,cancelable:!0}),g.to=a||n,g.from=l||n,g.item=i||n,g.clone=r,g.oldIndex=s,g.newIndex=c,g.oldDraggableIndex=u,g.newDraggableIndex=d,g.originalEvent=h,g.pullMode=f?f.lastPutMode:void 0;var v,b=I(I({},p),G.getEventProperties(o,e));for(v in b)g[v]=b[v];n&&n.dispatchEvent(g),m[t]&&m[t].call(e,g)}}function q(t,e){var n=(o=2<arguments.length&&void 0!==arguments[2]?arguments[2]:{}).evt,o=l(o,V);G.pluginEvent.bind(Ht)(t,e,I({dragEl:$,parentEl:Q,ghostEl:J,rootEl:tt,nextEl:et,lastDownEl:nt,cloneEl:ot,cloneHidden:it,dragStarted:vt,putSortable:ut,activeSortable:Ht.active,originalEvent:n,oldIndex:rt,oldDraggableIndex:lt,newIndex:at,newDraggableIndex:st,hideGhostForTarget:Yt,unhideGhostForTarget:Bt,cloneNowHidden:function(){it=!0},cloneNowShown:function(){it=!1},dispatchSortableEvent:function(t){Z({sortable:e,name:t,originalEvent:n})}},o))}var V=["evt"];function Z(t){U(I({putSortable:ut,cloneEl:ot,targetEl:$,rootEl:tt,oldIndex:rt,oldDraggableIndex:lt,newIndex:at,newDraggableIndex:st},t))}var $,Q,J,tt,et,nt,ot,it,rt,at,lt,st,ct,ut,dt,ht,ft,pt,gt,mt,vt,bt,yt,wt,Dt,Et=!1,St=!1,_t=[],Ct=!1,Tt=!1,xt=[],Ot=!1,Mt=[],At="undefined"!=typeof document,Nt=d,It=w||y?"cssFloat":"float",Pt=At&&!n&&!d&&"draggable"in document.createElement("div"),kt=function(){if(At){if(y)return!1;var t=document.createElement("x");return t.style.cssText="pointer-events:auto","auto"===t.style.pointerEvents}}(),Rt=function(t,e){var n=R(t),o=parseInt(n.width)-parseInt(n.paddingLeft)-parseInt(n.paddingRight)-parseInt(n.borderLeftWidth)-parseInt(n.borderRightWidth),i=B(t,0,e),r=B(t,1,e),a=i&&R(i),l=r&&R(r),s=a&&parseInt(a.marginLeft)+parseInt(a.marginRight)+X(i).width,t=l&&parseInt(l.marginLeft)+parseInt(l.marginRight)+X(r).width;if("flex"===n.display)return"column"===n.flexDirection||"column-reverse"===n.flexDirection?"vertical":"horizontal";if("grid"===n.display)return n.gridTemplateColumns.split(" ").length<=1?"vertical":"horizontal";if(i&&a.float&&"none"!==a.float){e="left"===a.float?"left":"right";return!r||"both"!==l.clear&&l.clear!==e?"horizontal":"vertical"}return i&&("block"===a.display||"flex"===a.display||"table"===a.display||"grid"===a.display||o<=s&&"none"===n[It]||r&&"none"===n[It]&&o<s+t)?"vertical":"horizontal"},Xt=function(t){function l(r,a){return function(t,e,n,o){var i=t.options.group.name&&e.options.group.name&&t.options.group.name===e.options.group.name;if(null==r&&(a||i))return!0;if(null==r||!1===r)return!1;if(a&&"clone"===r)return r;if("function"==typeof r)return l(r(t,e,n,o),a)(t,e,n,o);e=(a?t:e).options.group.name;return!0===r||"string"==typeof r&&r===e||r.join&&-1<r.indexOf(e)}}var e={},n=t.group;n&&"object"==s(n)||(n={name:n}),e.name=n.name,e.checkPull=l(n.pull,!0),e.checkPut=l(n.put),e.revertClone=n.revertClone,t.group=e},Yt=function(){!kt&&J&&R(J,"display","none")},Bt=function(){!kt&&J&&R(J,"display","")};At&&!n&&document.addEventListener("click",function(t){if(St)return t.preventDefault(),t.stopPropagation&&t.stopPropagation(),t.stopImmediatePropagation&&t.stopImmediatePropagation(),St=!1},!0);function Ft(t){if($){t=t.touches?t.touches[0]:t;var e=(i=t.clientX,r=t.clientY,_t.some(function(t){var e=t[K].options.emptyInsertThreshold;if(e&&!F(t)){var n=X(t),o=i>=n.left-e&&i<=n.right+e,e=r>=n.top-e&&r<=n.bottom+e;return o&&e?a=t:void 0}}),a);if(e){var n,o={};for(n in t)t.hasOwnProperty(n)&&(o[n]=t[n]);o.target=o.rootEl=e,o.preventDefault=void 0,o.stopPropagation=void 0,e[K]._onDragOver(o)}}var i,r,a}function jt(t){$&&$.parentNode[K]._isOutsideThisEl(t.target)}function Ht(t,e){if(!t||!t.nodeType||1!==t.nodeType)throw"Sortable: `el` must be an HTMLElement, not ".concat({}.toString.call(t));this.el=t,this.options=e=a({},e),t[K]=this;var n,o,i={group:null,sort:!0,disabled:!1,store:null,handle:null,draggable:/^[uo]l$/i.test(t.nodeName)?">li":">*",swapThreshold:1,invertSwap:!1,invertedSwapThreshold:null,removeCloneOnHide:!0,direction:function(){return Rt(t,this.options)},ghostClass:"sortable-ghost",chosenClass:"sortable-chosen",dragClass:"sortable-drag",ignore:"a, img",filter:null,preventOnFilter:!0,animation:0,easing:null,setData:function(t,e){t.setData("Text",e.textContent)},dropBubble:!1,dragoverBubble:!1,dataIdAttr:"data-id",delay:0,delayOnTouchOnly:!1,touchStartThreshold:(Number.parseInt?Number:window).parseInt(window.devicePixelRatio,10)||1,forceFallback:!1,fallbackClass:"sortable-fallback",fallbackOnBody:!1,fallbackTolerance:0,fallbackOffset:{x:0,y:0},supportPointer:!1!==Ht.supportPointer&&"PointerEvent"in window&&(!u||d),emptyInsertThreshold:5};for(n in G.initializePlugins(this,t,i),i)n in e||(e[n]=i[n]);for(o in Xt(e),this)"_"===o.charAt(0)&&"function"==typeof this[o]&&(this[o]=this[o].bind(this));this.nativeDraggable=!e.forceFallback&&Pt,this.nativeDraggable&&(this.options.touchStartThreshold=1),e.supportPointer?f(t,"pointerdown",this._onTapStart):(f(t,"mousedown",this._onTapStart),f(t,"touchstart",this._onTapStart)),this.nativeDraggable&&(f(t,"dragover",this),f(t,"dragenter",this)),_t.push(this.el),e.store&&e.store.get&&this.sort(e.store.get(this)||[]),a(this,N())}function Lt(t,e,n,o,i,r,a,l){var s,c,u=t[K],d=u.options.onMove;return!window.CustomEvent||y||w?(s=document.createEvent("Event")).initEvent("move",!0,!0):s=new CustomEvent("move",{bubbles:!0,cancelable:!0}),s.to=e,s.from=t,s.dragged=n,s.draggedRect=o,s.related=i||e,s.relatedRect=r||X(e),s.willInsertAfter=l,s.originalEvent=a,t.dispatchEvent(s),c=d?d.call(u,s,a):c}function Kt(t){t.draggable=!1}function Wt(){Ot=!1}function zt(t){return setTimeout(t,0)}function Gt(t){return clearTimeout(t)}Ht.prototype={constructor:Ht,_isOutsideThisEl:function(t){this.el.contains(t)||t===this.el||(bt=null)},_getDirection:function(t,e){return"function"==typeof this.options.direction?this.options.direction.call(this,t,e,$):this.options.direction},_onTapStart:function(e){if(e.cancelable){var n=this,o=this.el,t=this.options,i=t.preventOnFilter,r=e.type,a=e.touches&&e.touches[0]||e.pointerType&&"touch"===e.pointerType&&e,l=(a||e).target,s=e.target.shadowRoot&&(e.path&&e.path[0]||e.composedPath&&e.composedPath()[0])||l,c=t.filter;if(!function(t){Mt.length=0;var e=t.getElementsByTagName("input"),n=e.length;for(;n--;){var o=e[n];o.checked&&Mt.push(o)}}(o),!$&&!(/mousedown|pointerdown/.test(r)&&0!==e.button||t.disabled)&&!s.isContentEditable&&(this.nativeDraggable||!u||!l||"SELECT"!==l.tagName.toUpperCase())&&!((l=P(l,t.draggable,o,!1))&&l.animated||nt===l)){if(rt=j(l),lt=j(l,t.draggable),"function"==typeof c){if(c.call(this,e,l,this))return Z({sortable:n,rootEl:s,name:"filter",targetEl:l,toEl:o,fromEl:o}),q("filter",n,{evt:e}),void(i&&e.preventDefault())}else if(c=c&&c.split(",").some(function(t){if(t=P(s,t.trim(),o,!1))return Z({sortable:n,rootEl:t,name:"filter",targetEl:l,fromEl:o,toEl:o}),q("filter",n,{evt:e}),!0}))return void(i&&e.preventDefault());t.handle&&!P(s,t.handle,o,!1)||this._prepareDragStart(e,a,l)}}},_prepareDragStart:function(t,e,n){var o,i=this,r=i.el,a=i.options,l=r.ownerDocument;n&&!$&&n.parentNode===r&&(o=X(n),tt=r,Q=($=n).parentNode,et=$.nextSibling,nt=n,ct=a.group,dt={target:Ht.dragged=$,clientX:(e||t).clientX,clientY:(e||t).clientY},gt=dt.clientX-o.left,mt=dt.clientY-o.top,this._lastX=(e||t).clientX,this._lastY=(e||t).clientY,$.style["will-change"]="all",o=function(){q("delayEnded",i,{evt:t}),Ht.eventCanceled?i._onDrop():(i._disableDelayedDragEvents(),!c&&i.nativeDraggable&&($.draggable=!0),i._triggerDragStart(t,e),Z({sortable:i,name:"choose",originalEvent:t}),k($,a.chosenClass,!0))},a.ignore.split(",").forEach(function(t){E($,t.trim(),Kt)}),f(l,"dragover",Ft),f(l,"mousemove",Ft),f(l,"touchmove",Ft),a.supportPointer?(f(l,"pointerup",i._onDrop),this.nativeDraggable||f(l,"pointercancel",i._onDrop)):(f(l,"mouseup",i._onDrop),f(l,"touchend",i._onDrop),f(l,"touchcancel",i._onDrop)),c&&this.nativeDraggable&&(this.options.touchStartThreshold=4,$.draggable=!0),q("delayStart",this,{evt:t}),!a.delay||a.delayOnTouchOnly&&!e||this.nativeDraggable&&(w||y)?o():Ht.eventCanceled?this._onDrop():(a.supportPointer?(f(l,"pointerup",i._disableDelayedDrag),f(l,"pointercancel",i._disableDelayedDrag)):(f(l,"mouseup",i._disableDelayedDrag),f(l,"touchend",i._disableDelayedDrag),f(l,"touchcancel",i._disableDelayedDrag)),f(l,"mousemove",i._delayedDragTouchMoveHandler),f(l,"touchmove",i._delayedDragTouchMoveHandler),a.supportPointer&&f(l,"pointermove",i._delayedDragTouchMoveHandler),i._dragStartTimer=setTimeout(o,a.delay)))},_delayedDragTouchMoveHandler:function(t){t=t.touches?t.touches[0]:t;Math.max(Math.abs(t.clientX-this._lastX),Math.abs(t.clientY-this._lastY))>=Math.floor(this.options.touchStartThreshold/(this.nativeDraggable&&window.devicePixelRatio||1))&&this._disableDelayedDrag()},_disableDelayedDrag:function(){$&&Kt($),clearTimeout(this._dragStartTimer),this._disableDelayedDragEvents()},_disableDelayedDragEvents:function(){var t=this.el.ownerDocument;p(t,"mouseup",this._disableDelayedDrag),p(t,"touchend",this._disableDelayedDrag),p(t,"touchcancel",this._disableDelayedDrag),p(t,"pointerup",this._disableDelayedDrag),p(t,"pointercancel",this._disableDelayedDrag),p(t,"mousemove",this._delayedDragTouchMoveHandler),p(t,"touchmove",this._delayedDragTouchMoveHandler),p(t,"pointermove",this._delayedDragTouchMoveHandler)},_triggerDragStart:function(t,e){e=e||"touch"==t.pointerType&&t,!this.nativeDraggable||e?this.options.supportPointer?f(document,"pointermove",this._onTouchMove):f(document,e?"touchmove":"mousemove",this._onTouchMove):(f($,"dragend",this),f(tt,"dragstart",this._onDragStart));try{document.selection?zt(function(){document.selection.empty()}):window.getSelection().removeAllRanges()}catch(t){}},_dragStarted:function(t,e){var n;Et=!1,tt&&$?(q("dragStarted",this,{evt:e}),this.nativeDraggable&&f(document,"dragover",jt),n=this.options,t||k($,n.dragClass,!1),k($,n.ghostClass,!0),Ht.active=this,t&&this._appendGhost(),Z({sortable:this,name:"start",originalEvent:e})):this._nulling()},_emulateDragOver:function(){if(ht){this._lastX=ht.clientX,this._lastY=ht.clientY,Yt();for(var t=document.elementFromPoint(ht.clientX,ht.clientY),e=t;t&&t.shadowRoot&&(t=t.shadowRoot.elementFromPoint(ht.clientX,ht.clientY))!==e;)e=t;if($.parentNode[K]._isOutsideThisEl(t),e)do{if(e[K])if(e[K]._onDragOver({clientX:ht.clientX,clientY:ht.clientY,target:t,rootEl:e})&&!this.options.dragoverBubble)break}while(e=m(t=e));Bt()}},_onTouchMove:function(t){if(dt){var e=this.options,n=e.fallbackTolerance,o=e.fallbackOffset,i=t.touches?t.touches[0]:t,r=J&&D(J,!0),a=J&&r&&r.a,l=J&&r&&r.d,e=Nt&&Dt&&S(Dt),a=(i.clientX-dt.clientX+o.x)/(a||1)+(e?e[0]-xt[0]:0)/(a||1),l=(i.clientY-dt.clientY+o.y)/(l||1)+(e?e[1]-xt[1]:0)/(l||1);if(!Ht.active&&!Et){if(n&&Math.max(Math.abs(i.clientX-this._lastX),Math.abs(i.clientY-this._lastY))<n)return;this._onDragStart(t,!0)}J&&(r?(r.e+=a-(ft||0),r.f+=l-(pt||0)):r={a:1,b:0,c:0,d:1,e:a,f:l},r="matrix(".concat(r.a,",").concat(r.b,",").concat(r.c,",").concat(r.d,",").concat(r.e,",").concat(r.f,")"),R(J,"webkitTransform",r),R(J,"mozTransform",r),R(J,"msTransform",r),R(J,"transform",r),ft=a,pt=l,ht=i),t.cancelable&&t.preventDefault()}},_appendGhost:function(){if(!J){var t=this.options.fallbackOnBody?document.body:tt,e=X($,!0,Nt,!0,t),n=this.options;if(Nt){for(Dt=t;"static"===R(Dt,"position")&&"none"===R(Dt,"transform")&&Dt!==document;)Dt=Dt.parentNode;Dt!==document.body&&Dt!==document.documentElement?(Dt===document&&(Dt=O()),e.top+=Dt.scrollTop,e.left+=Dt.scrollLeft):Dt=O(),xt=S(Dt)}k(J=$.cloneNode(!0),n.ghostClass,!1),k(J,n.fallbackClass,!0),k(J,n.dragClass,!0),R(J,"transition",""),R(J,"transform",""),R(J,"box-sizing","border-box"),R(J,"margin",0),R(J,"top",e.top),R(J,"left",e.left),R(J,"width",e.width),R(J,"height",e.height),R(J,"opacity","0.8"),R(J,"position",Nt?"absolute":"fixed"),R(J,"zIndex","100000"),R(J,"pointerEvents","none"),Ht.ghost=J,t.appendChild(J),R(J,"transform-origin",gt/parseInt(J.style.width)*100+"% "+mt/parseInt(J.style.height)*100+"%")}},_onDragStart:function(t,e){var n=this,o=t.dataTransfer,i=n.options;q("dragStart",this,{evt:t}),Ht.eventCanceled?this._onDrop():(q("setupClone",this),Ht.eventCanceled||((ot=T($)).removeAttribute("id"),ot.draggable=!1,ot.style["will-change"]="",this._hideClone(),k(ot,this.options.chosenClass,!1),Ht.clone=ot),n.cloneId=zt(function(){q("clone",n),Ht.eventCanceled||(n.options.removeCloneOnHide||tt.insertBefore(ot,$),n._hideClone(),Z({sortable:n,name:"clone"}))}),e||k($,i.dragClass,!0),e?(St=!0,n._loopId=setInterval(n._emulateDragOver,50)):(p(document,"mouseup",n._onDrop),p(document,"touchend",n._onDrop),p(document,"touchcancel",n._onDrop),o&&(o.effectAllowed="move",i.setData&&i.setData.call(n,o,$)),f(document,"drop",n),R($,"transform","translateZ(0)")),Et=!0,n._dragStartId=zt(n._dragStarted.bind(n,e,t)),f(document,"selectstart",n),vt=!0,window.getSelection().removeAllRanges(),u&&R(document.body,"user-select","none"))},_onDragOver:function(n){var o,i,r,t,e,a=this.el,l=n.target,s=this.options,c=s.group,u=Ht.active,d=ct===c,h=s.sort,f=ut||u,p=this,g=!1;if(!Ot){if(void 0!==n.preventDefault&&n.cancelable&&n.preventDefault(),l=P(l,s.draggable,a,!0),O("dragOver"),Ht.eventCanceled)return g;if($.contains(n.target)||l.animated&&l.animatingX&&l.animatingY||p._ignoreWhileAnimating===l)return A(!1);if(St=!1,u&&!s.disabled&&(d?h||(i=Q!==tt):ut===this||(this.lastPutMode=ct.checkPull(this,u,$,n))&&c.checkPut(this,u,$,n))){if(r="vertical"===this._getDirection(n,l),o=X($),O("dragOverValid"),Ht.eventCanceled)return g;if(i)return Q=tt,M(),this._hideClone(),O("revert"),Ht.eventCanceled||(et?tt.insertBefore($,et):tt.appendChild($)),A(!0);var m=F(a,s.draggable);if(m&&(S=n,c=r,x=X(F((E=this).el,E.options.draggable)),E=L(E.el,E.options,J),!(c?S.clientX>E.right+10||S.clientY>x.bottom&&S.clientX>x.left:S.clientY>E.bottom+10||S.clientX>x.right&&S.clientY>x.top)||m.animated)){if(m&&(t=n,e=r,C=X(B((_=this).el,0,_.options,!0)),_=L(_.el,_.options,J),e?t.clientX<_.left-10||t.clientY<C.top&&t.clientX<C.right:t.clientY<_.top-10||t.clientY<C.bottom&&t.clientX<C.left)){var v=B(a,0,s,!0);if(v===$)return A(!1);if(D=X(l=v),!1!==Lt(tt,a,$,o,l,D,n,!1))return M(),a.insertBefore($,v),Q=a,N(),A(!0)}else if(l.parentNode===a){var b,y,w,D=X(l),E=$.parentNode!==a,S=(S=$.animated&&$.toRect||o,x=l.animated&&l.toRect||D,_=(e=r)?S.left:S.top,t=e?S.right:S.bottom,C=e?S.width:S.height,v=e?x.left:x.top,S=e?x.right:x.bottom,x=e?x.width:x.height,!(_===v||t===S||_+C/2===v+x/2)),_=r?"top":"left",C=Y(l,"top","top")||Y($,"top","top"),v=C?C.scrollTop:void 0;if(bt!==l&&(y=D[_],Ct=!1,Tt=!S&&s.invertSwap||E),0!==(b=function(t,e,n,o,i,r,a,l){var s=o?t.clientY:t.clientX,c=o?n.height:n.width,t=o?n.top:n.left,o=o?n.bottom:n.right,n=!1;if(!a)if(l&&wt<c*i){if(Ct=!Ct&&(1===yt?t+c*r/2<s:s<o-c*r/2)?!0:Ct)n=!0;else if(1===yt?s<t+wt:o-wt<s)return-yt}else if(t+c*(1-i)/2<s&&s<o-c*(1-i)/2)return function(t){return j($)<j(t)?1:-1}(e);if((n=n||a)&&(s<t+c*r/2||o-c*r/2<s))return t+c/2<s?1:-1;return 0}(n,l,D,r,S?1:s.swapThreshold,null==s.invertedSwapThreshold?s.swapThreshold:s.invertedSwapThreshold,Tt,bt===l)))for(var T=j($);(w=Q.children[T-=b])&&("none"===R(w,"display")||w===J););if(0===b||w===l)return A(!1);yt=b;var x=(bt=l).nextElementSibling,E=!1,S=Lt(tt,a,$,o,l,D,n,E=1===b);if(!1!==S)return 1!==S&&-1!==S||(E=1===S),Ot=!0,setTimeout(Wt,30),M(),E&&!x?a.appendChild($):l.parentNode.insertBefore($,E?x:l),C&&H(C,0,v-C.scrollTop),Q=$.parentNode,void 0===y||Tt||(wt=Math.abs(y-X(l)[_])),N(),A(!0)}}else{if(m===$)return A(!1);if((l=m&&a===n.target?m:l)&&(D=X(l)),!1!==Lt(tt,a,$,o,l,D,n,!!l))return M(),m&&m.nextSibling?a.insertBefore($,m.nextSibling):a.appendChild($),Q=a,N(),A(!0)}if(a.contains($))return A(!1)}return!1}function O(t,e){q(t,p,I({evt:n,isOwner:d,axis:r?"vertical":"horizontal",revert:i,dragRect:o,targetRect:D,canSort:h,fromSortable:f,target:l,completed:A,onMove:function(t,e){return Lt(tt,a,$,o,t,X(t),n,e)},changed:N},e))}function M(){O("dragOverAnimationCapture"),p.captureAnimationState(),p!==f&&f.captureAnimationState()}function A(t){return O("dragOverCompleted",{insertion:t}),t&&(d?u._hideClone():u._showClone(p),p!==f&&(k($,(ut||u).options.ghostClass,!1),k($,s.ghostClass,!0)),ut!==p&&p!==Ht.active?ut=p:p===Ht.active&&ut&&(ut=null),f===p&&(p._ignoreWhileAnimating=l),p.animateAll(function(){O("dragOverAnimationComplete"),p._ignoreWhileAnimating=null}),p!==f&&(f.animateAll(),f._ignoreWhileAnimating=null)),(l===$&&!$.animated||l===a&&!l.animated)&&(bt=null),s.dragoverBubble||n.rootEl||l===document||($.parentNode[K]._isOutsideThisEl(n.target),t||Ft(n)),!s.dragoverBubble&&n.stopPropagation&&n.stopPropagation(),g=!0}function N(){at=j($),st=j($,s.draggable),Z({sortable:p,name:"change",toEl:a,newIndex:at,newDraggableIndex:st,originalEvent:n})}},_ignoreWhileAnimating:null,_offMoveEvents:function(){p(document,"mousemove",this._onTouchMove),p(document,"touchmove",this._onTouchMove),p(document,"pointermove",this._onTouchMove),p(document,"dragover",Ft),p(document,"mousemove",Ft),p(document,"touchmove",Ft)},_offUpEvents:function(){var t=this.el.ownerDocument;p(t,"mouseup",this._onDrop),p(t,"touchend",this._onDrop),p(t,"pointerup",this._onDrop),p(t,"pointercancel",this._onDrop),p(t,"touchcancel",this._onDrop),p(document,"selectstart",this)},_onDrop:function(t){var e=this.el,n=this.options;at=j($),st=j($,n.draggable),q("drop",this,{evt:t}),Q=$&&$.parentNode,at=j($),st=j($,n.draggable),Ht.eventCanceled||(Ct=Tt=Et=!1,clearInterval(this._loopId),clearTimeout(this._dragStartTimer),Gt(this.cloneId),Gt(this._dragStartId),this.nativeDraggable&&(p(document,"drop",this),p(e,"dragstart",this._onDragStart)),this._offMoveEvents(),this._offUpEvents(),u&&R(document.body,"user-select",""),R($,"transform",""),t&&(vt&&(t.cancelable&&t.preventDefault(),n.dropBubble||t.stopPropagation()),J&&J.parentNode&&J.parentNode.removeChild(J),(tt===Q||ut&&"clone"!==ut.lastPutMode)&&ot&&ot.parentNode&&ot.parentNode.removeChild(ot),$&&(this.nativeDraggable&&p($,"dragend",this),Kt($),$.style["will-change"]="",vt&&!Et&&k($,(ut||this).options.ghostClass,!1),k($,this.options.chosenClass,!1),Z({sortable:this,name:"unchoose",toEl:Q,newIndex:null,newDraggableIndex:null,originalEvent:t}),tt!==Q?(0<=at&&(Z({rootEl:Q,name:"add",toEl:Q,fromEl:tt,originalEvent:t}),Z({sortable:this,name:"remove",toEl:Q,originalEvent:t}),Z({rootEl:Q,name:"sort",toEl:Q,fromEl:tt,originalEvent:t}),Z({sortable:this,name:"sort",toEl:Q,originalEvent:t})),ut&&ut.save()):at!==rt&&0<=at&&(Z({sortable:this,name:"update",toEl:Q,originalEvent:t}),Z({sortable:this,name:"sort",toEl:Q,originalEvent:t})),Ht.active&&(null!=at&&-1!==at||(at=rt,st=lt),Z({sortable:this,name:"end",toEl:Q,originalEvent:t}),this.save())))),this._nulling()},_nulling:function(){q("nulling",this),tt=$=Q=J=et=ot=nt=it=dt=ht=vt=at=st=rt=lt=bt=yt=ut=ct=Ht.dragged=Ht.ghost=Ht.clone=Ht.active=null;var e=this.el;Mt.forEach(function(t){e.contains(t)&&(t.checked=!0)}),Mt.length=ft=pt=0},handleEvent:function(t){switch(t.type){case"drop":case"dragend":this._onDrop(t);break;case"dragenter":case"dragover":$&&(this._onDragOver(t),function(t){t.dataTransfer&&(t.dataTransfer.dropEffect="move");t.cancelable&&t.preventDefault()}(t));break;case"selectstart":t.preventDefault()}},toArray:function(){for(var t,e=[],n=this.el.children,o=0,i=n.length,r=this.options;o<i;o++)P(t=n[o],r.draggable,this.el,!1)&&e.push(t.getAttribute(r.dataIdAttr)||function(t){var e=t.tagName+t.className+t.src+t.href+t.textContent,n=e.length,o=0;for(;n--;)o+=e.charCodeAt(n);return o.toString(36)}(t));return e},sort:function(t,e){var n={},o=this.el;this.toArray().forEach(function(t,e){e=o.children[e];P(e,this.options.draggable,o,!1)&&(n[t]=e)},this),e&&this.captureAnimationState(),t.forEach(function(t){n[t]&&(o.removeChild(n[t]),o.appendChild(n[t]))}),e&&this.animateAll()},save:function(){var t=this.options.store;t&&t.set&&t.set(this)},closest:function(t,e){return P(t,e||this.options.draggable,this.el,!1)},option:function(t,e){var n=this.options;if(void 0===e)return n[t];var o=G.modifyOption(this,t,e);n[t]=void 0!==o?o:e,"group"===t&&Xt(n)},destroy:function(){q("destroy",this);var t=this.el;t[K]=null,p(t,"mousedown",this._onTapStart),p(t,"touchstart",this._onTapStart),p(t,"pointerdown",this._onTapStart),this.nativeDraggable&&(p(t,"dragover",this),p(t,"dragenter",this)),Array.prototype.forEach.call(t.querySelectorAll("[draggable]"),function(t){t.removeAttribute("draggable")}),this._onDrop(),this._disableDelayedDragEvents(),_t.splice(_t.indexOf(this.el),1),this.el=t=null},_hideClone:function(){it||(q("hideClone",this),Ht.eventCanceled||(R(ot,"display","none"),this.options.removeCloneOnHide&&ot.parentNode&&ot.parentNode.removeChild(ot),it=!0))},_showClone:function(t){"clone"===t.lastPutMode?it&&(q("showClone",this),Ht.eventCanceled||($.parentNode!=tt||this.options.group.revertClone?et?tt.insertBefore(ot,et):tt.appendChild(ot):tt.insertBefore(ot,$),this.options.group.revertClone&&this.animate($,ot),R(ot,"display",""),it=!1)):this._hideClone()}},At&&f(document,"touchmove",function(t){(Ht.active||Et)&&t.cancelable&&t.preventDefault()}),Ht.utils={on:f,off:p,css:R,find:E,is:function(t,e){return!!P(t,e,t,!1)},extend:function(t,e){if(t&&e)for(var n in e)e.hasOwnProperty(n)&&(t[n]=e[n]);return t},throttle:C,closest:P,toggleClass:k,clone:T,index:j,nextTick:zt,cancelNextTick:Gt,detectDirection:Rt,getChild:B,expando:K},Ht.get=function(t){return t[K]},Ht.mount=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];(e=e[0].constructor===Array?e[0]:e).forEach(function(t){if(!t.prototype||!t.prototype.constructor)throw"Sortable: Mounted plugin must be a constructor function, not ".concat({}.toString.call(t));t.utils&&(Ht.utils=I(I({},Ht.utils),t.utils)),G.mount(t)})},Ht.create=function(t,e){return new Ht(t,e)};var Ut,qt,Vt,Zt,$t,Qt,Jt=[],te=!(Ht.version="1.15.7");function ee(){Jt.forEach(function(t){clearInterval(t.pid)}),Jt=[]}function ne(){clearInterval(Qt)}var oe,ie=C(function(n,t,e,o){if(t.scroll){var i,r=(n.touches?n.touches[0]:n).clientX,a=(n.touches?n.touches[0]:n).clientY,l=t.scrollSensitivity,s=t.scrollSpeed,c=O(),u=!1;qt!==e&&(qt=e,ee(),Ut=t.scroll,i=t.scrollFn,!0===Ut&&(Ut=M(e,!0)));var d=0,h=Ut;do{var f=h,p=X(f),g=p.top,m=p.bottom,v=p.left,b=p.right,y=p.width,w=p.height,D=void 0,E=void 0,S=f.scrollWidth,_=f.scrollHeight,C=R(f),T=f.scrollLeft,p=f.scrollTop,E=f===c?(D=y<S&&("auto"===C.overflowX||"scroll"===C.overflowX||"visible"===C.overflowX),w<_&&("auto"===C.overflowY||"scroll"===C.overflowY||"visible"===C.overflowY)):(D=y<S&&("auto"===C.overflowX||"scroll"===C.overflowX),w<_&&("auto"===C.overflowY||"scroll"===C.overflowY)),T=D&&(Math.abs(b-r)<=l&&T+y<S)-(Math.abs(v-r)<=l&&!!T),p=E&&(Math.abs(m-a)<=l&&p+w<_)-(Math.abs(g-a)<=l&&!!p);if(!Jt[d])for(var x=0;x<=d;x++)Jt[x]||(Jt[x]={});Jt[d].vx==T&&Jt[d].vy==p&&Jt[d].el===f||(Jt[d].el=f,Jt[d].vx=T,Jt[d].vy=p,clearInterval(Jt[d].pid),0==T&&0==p||(u=!0,Jt[d].pid=setInterval(function(){o&&0===this.layer&&Ht.active._onTouchMove($t);var t=Jt[this.layer].vy?Jt[this.layer].vy*s:0,e=Jt[this.layer].vx?Jt[this.layer].vx*s:0;"function"==typeof i&&"continue"!==i.call(Ht.dragged.parentNode[K],e,t,n,$t,Jt[this.layer].el)||H(Jt[this.layer].el,e,t)}.bind({layer:d}),24))),d++}while(t.bubbleScroll&&h!==c&&(h=M(h,!1)));te=u}},30),n=function(t){var e=t.originalEvent,n=t.putSortable,o=t.dragEl,i=t.activeSortable,r=t.dispatchSortableEvent,a=t.hideGhostForTarget,t=t.unhideGhostForTarget;e&&(i=n||i,a(),e=e.changedTouches&&e.changedTouches.length?e.changedTouches[0]:e,e=document.elementFromPoint(e.clientX,e.clientY),t(),i&&!i.el.contains(e)&&(r("spill"),this.onSpill({dragEl:o,putSortable:n})))};function re(){}function ae(){}re.prototype={startIndex:null,dragStart:function(t){t=t.oldDraggableIndex;this.startIndex=t},onSpill:function(t){var e=t.dragEl,n=t.putSortable;this.sortable.captureAnimationState(),n&&n.captureAnimationState();t=B(this.sortable.el,this.startIndex,this.options);t?this.sortable.el.insertBefore(e,t):this.sortable.el.appendChild(e),this.sortable.animateAll(),n&&n.animateAll()},drop:n},a(re,{pluginName:"revertOnSpill"}),ae.prototype={onSpill:function(t){var e=t.dragEl,t=t.putSortable||this.sortable;t.captureAnimationState(),e.parentNode&&e.parentNode.removeChild(e),t.animateAll()},drop:n},a(ae,{pluginName:"removeOnSpill"});var le,se,ce,ue,de,he=[],fe=[],pe=!1,ge=!1,me=!1;function ve(n,o){fe.forEach(function(t,e){e=o.children[t.sortableIndex+(n?Number(e):0)];e?o.insertBefore(t,e):o.appendChild(t)})}function be(){he.forEach(function(t){t!==ce&&t.parentNode&&t.parentNode.removeChild(t)})}return Ht.mount(new function(){function t(){for(var t in this.defaults={scroll:!0,forceAutoScrollFallback:!1,scrollSensitivity:30,scrollSpeed:10,bubbleScroll:!0},this)"_"===t.charAt(0)&&"function"==typeof this[t]&&(this[t]=this[t].bind(this))}return t.prototype={dragStarted:function(t){t=t.originalEvent;this.sortable.nativeDraggable?f(document,"dragover",this._handleAutoScroll):this.options.supportPointer?f(document,"pointermove",this._handleFallbackAutoScroll):t.touches?f(document,"touchmove",this._handleFallbackAutoScroll):f(document,"mousemove",this._handleFallbackAutoScroll)},dragOverCompleted:function(t){t=t.originalEvent;this.options.dragOverBubble||t.rootEl||this._handleAutoScroll(t)},drop:function(){this.sortable.nativeDraggable?p(document,"dragover",this._handleAutoScroll):(p(document,"pointermove",this._handleFallbackAutoScroll),p(document,"touchmove",this._handleFallbackAutoScroll),p(document,"mousemove",this._handleFallbackAutoScroll)),ne(),ee(),clearTimeout(v),v=void 0},nulling:function(){$t=qt=Ut=te=Qt=Vt=Zt=null,Jt.length=0},_handleFallbackAutoScroll:function(t){this._handleAutoScroll(t,!0)},_handleAutoScroll:function(e,n){var o,i=this,r=(e.touches?e.touches[0]:e).clientX,a=(e.touches?e.touches[0]:e).clientY,t=document.elementFromPoint(r,a);$t=e,n||this.options.forceAutoScrollFallback||w||y||u?(ie(e,this.options,t,n),o=M(t,!0),!te||Qt&&r===Vt&&a===Zt||(Qt&&ne(),Qt=setInterval(function(){var t=M(document.elementFromPoint(r,a),!0);t!==o&&(o=t,ee()),ie(e,i.options,t,n)},10),Vt=r,Zt=a)):this.options.bubbleScroll&&M(t,!0)!==O()?ie(e,this.options,M(t,!1),!1):ee()}},a(t,{pluginName:"scroll",initializeByDefault:!0})}),Ht.mount(ae,re),Ht.mount(new function(){function t(){this.defaults={swapClass:"sortable-swap-highlight"}}return t.prototype={dragStart:function(t){t=t.dragEl;oe=t},dragOverValid:function(t){var e=t.completed,n=t.target,o=t.onMove,i=t.activeSortable,r=t.changed,a=t.cancel;i.options.swap&&(t=this.sortable.el,i=this.options,n&&n!==t&&(t=oe,oe=!1!==o(n)?(k(n,i.swapClass,!0),n):null,t&&t!==oe&&k(t,i.swapClass,!1)),r(),e(!0),a())},drop:function(t){var e,n,o=t.activeSortable,i=t.putSortable,r=t.dragEl,a=i||this.sortable,l=this.options;oe&&k(oe,l.swapClass,!1),oe&&(l.swap||i&&i.options.swap)&&r!==oe&&(a.captureAnimationState(),a!==o&&o.captureAnimationState(),n=oe,t=(e=r).parentNode,l=n.parentNode,t&&l&&!t.isEqualNode(n)&&!l.isEqualNode(e)&&(i=j(e),r=j(n),t.isEqualNode(l)&&i<r&&r++,t.insertBefore(n,t.children[i]),l.insertBefore(e,l.children[r])),a.animateAll(),a!==o&&o.animateAll())},nulling:function(){oe=null}},a(t,{pluginName:"swap",eventProperties:function(){return{swapItem:oe}}})}),Ht.mount(new function(){function t(o){for(var t in this)"_"===t.charAt(0)&&"function"==typeof this[t]&&(this[t]=this[t].bind(this));o.options.avoidImplicitDeselect||(o.options.supportPointer?f(document,"pointerup",this._deselectMultiDrag):(f(document,"mouseup",this._deselectMultiDrag),f(document,"touchend",this._deselectMultiDrag))),f(document,"keydown",this._checkKeyDown),f(document,"keyup",this._checkKeyUp),this.defaults={selectedClass:"sortable-selected",multiDragKey:null,avoidImplicitDeselect:!1,setData:function(t,e){var n="";he.length&&se===o?he.forEach(function(t,e){n+=(e?", ":"")+t.textContent}):n=e.textContent,t.setData("Text",n)}}}return t.prototype={multiDragKeyDown:!1,isMultiDrag:!1,delayStartGlobal:function(t){t=t.dragEl;ce=t},delayEnded:function(){this.isMultiDrag=~he.indexOf(ce)},setupClone:function(t){var e=t.sortable,t=t.cancel;if(this.isMultiDrag){for(var n=0;n<he.length;n++)fe.push(T(he[n])),fe[n].sortableIndex=he[n].sortableIndex,fe[n].draggable=!1,fe[n].style["will-change"]="",k(fe[n],this.options.selectedClass,!1),he[n]===ce&&k(fe[n],this.options.chosenClass,!1);e._hideClone(),t()}},clone:function(t){var e=t.sortable,n=t.rootEl,o=t.dispatchSortableEvent,t=t.cancel;this.isMultiDrag&&(this.options.removeCloneOnHide||he.length&&se===e&&(ve(!0,n),o("clone"),t()))},showClone:function(t){var e=t.cloneNowShown,n=t.rootEl,t=t.cancel;this.isMultiDrag&&(ve(!1,n),fe.forEach(function(t){R(t,"display","")}),e(),de=!1,t())},hideClone:function(t){var e=this,n=(t.sortable,t.cloneNowHidden),t=t.cancel;this.isMultiDrag&&(fe.forEach(function(t){R(t,"display","none"),e.options.removeCloneOnHide&&t.parentNode&&t.parentNode.removeChild(t)}),n(),de=!0,t())},dragStartGlobal:function(t){t.sortable;!this.isMultiDrag&&se&&se.multiDrag._deselectMultiDrag(),he.forEach(function(t){t.sortableIndex=j(t)}),he=he.sort(function(t,e){return t.sortableIndex-e.sortableIndex}),me=!0},dragStarted:function(t){var e,n=this,t=t.sortable;this.isMultiDrag&&(this.options.sort&&(t.captureAnimationState(),this.options.animation&&(he.forEach(function(t){t!==ce&&R(t,"position","absolute")}),e=X(ce,!1,!0,!0),he.forEach(function(t){t!==ce&&x(t,e)}),pe=ge=!0)),t.animateAll(function(){pe=ge=!1,n.options.animation&&he.forEach(function(t){A(t)}),n.options.sort&&be()}))},dragOver:function(t){var e=t.target,n=t.completed,t=t.cancel;ge&&~he.indexOf(e)&&(n(!1),t())},revert:function(t){var n,o,e=t.fromSortable,i=t.rootEl,r=t.sortable,a=t.dragRect;1<he.length&&(he.forEach(function(t){r.addAnimationState({target:t,rect:ge?X(t):a}),A(t),t.fromRect=a,e.removeAnimationState(t)}),ge=!1,n=!this.options.removeCloneOnHide,o=i,he.forEach(function(t,e){e=o.children[t.sortableIndex+(n?Number(e):0)];e?o.insertBefore(t,e):o.appendChild(t)}))},dragOverCompleted:function(t){var e,n=t.sortable,o=t.isOwner,i=t.insertion,r=t.activeSortable,a=t.parentEl,l=t.putSortable,t=this.options;i&&(o&&r._hideClone(),pe=!1,t.animation&&1<he.length&&(ge||!o&&!r.options.sort&&!l)&&(e=X(ce,!1,!0,!0),he.forEach(function(t){t!==ce&&(x(t,e),a.appendChild(t))}),ge=!0),o||(ge||be(),1<he.length?(o=de,r._showClone(n),r.options.animation&&!de&&o&&fe.forEach(function(t){r.addAnimationState({target:t,rect:ue}),t.fromRect=ue,t.thisAnimationDuration=null})):r._showClone(n)))},dragOverAnimationCapture:function(t){var e=t.dragRect,n=t.isOwner,t=t.activeSortable;he.forEach(function(t){t.thisAnimationDuration=null}),t.options.animation&&!n&&t.multiDrag.isMultiDrag&&(ue=a({},e),e=D(ce,!0),ue.top-=e.f,ue.left-=e.e)},dragOverAnimationComplete:function(){ge&&(ge=!1,be())},drop:function(t){var o,i,r,a,n,e,l,s=t.originalEvent,c=t.rootEl,u=t.parentEl,d=t.sortable,h=t.dispatchSortableEvent,f=t.oldIndex,t=t.putSortable,p=t||this.sortable;s&&(o=this.options,i=u.children,me||(o.multiDragKey&&!this.multiDragKeyDown&&this._deselectMultiDrag(),k(ce,o.selectedClass,!~he.indexOf(ce)),~he.indexOf(ce)?(he.splice(he.indexOf(ce),1),le=null,U({sortable:d,rootEl:c,name:"deselect",targetEl:ce,originalEvent:s})):(he.push(ce),U({sortable:d,rootEl:c,name:"select",targetEl:ce,originalEvent:s}),s.shiftKey&&le&&d.el.contains(le)?(r=j(le),a=j(ce),~r&&~a&&r!==a&&function(){for(var e,t=r<a?(e=r,a):(e=a,r+1),n=o.filter;e<t;e++)~he.indexOf(i[e])||P(i[e],o.draggable,u,!1)&&(n&&("function"==typeof n?n.call(d,s,i[e],d):n.split(",").some(function(t){return P(i[e],t.trim(),u,!1)}))||(k(i[e],o.selectedClass,!0),he.push(i[e]),U({sortable:d,rootEl:c,name:"select",targetEl:i[e],originalEvent:s})))}()):le=ce,se=p)),me&&this.isMultiDrag&&(ge=!1,(u[K].options.sort||u!==c)&&1<he.length&&(n=X(ce),e=j(ce,":not(."+this.options.selectedClass+")"),!pe&&o.animation&&(ce.thisAnimationDuration=null),p.captureAnimationState(),pe||(o.animation&&(ce.fromRect=n,he.forEach(function(t){var e;t.thisAnimationDuration=null,t!==ce&&(e=ge?X(t):n,t.fromRect=e,p.addAnimationState({target:t,rect:e}))})),be(),he.forEach(function(t){i[e]?u.insertBefore(t,i[e]):u.appendChild(t),e++}),f===j(ce)&&(l=!1,he.forEach(function(t){t.sortableIndex!==j(t)&&(l=!0)}),l&&(h("update"),h("sort")))),he.forEach(function(t){A(t)}),p.animateAll()),se=p),(c===u||t&&"clone"!==t.lastPutMode)&&fe.forEach(function(t){t.parentNode&&t.parentNode.removeChild(t)}))},nullingGlobal:function(){this.isMultiDrag=me=!1,fe.length=0},destroyGlobal:function(){this._deselectMultiDrag(),p(document,"pointerup",this._deselectMultiDrag),p(document,"mouseup",this._deselectMultiDrag),p(document,"touchend",this._deselectMultiDrag),p(document,"keydown",this._checkKeyDown),p(document,"keyup",this._checkKeyUp)},_deselectMultiDrag:function(t){if(!(void 0!==me&&me||se!==this.sortable||t&&P(t.target,this.options.draggable,this.sortable.el,!1)||t&&0!==t.button))for(;he.length;){var e=he[0];k(e,this.options.selectedClass,!1),he.shift(),U({sortable:this.sortable,rootEl:this.sortable.el,name:"deselect",targetEl:e,originalEvent:t})}},_checkKeyDown:function(t){t.key===this.options.multiDragKey&&(this.multiDragKeyDown=!0)},_checkKeyUp:function(t){t.key===this.options.multiDragKey&&(this.multiDragKeyDown=!1)}},a(t,{pluginName:"multiDrag",utils:{select:function(t){var e=t.parentNode[K];e&&e.options.multiDrag&&!~he.indexOf(t)&&(se&&se!==e&&(se.multiDrag._deselectMultiDrag(),se=e),k(t,e.options.selectedClass,!0),he.push(t))},deselect:function(t){var e=t.parentNode[K],n=he.indexOf(t);e&&e.options.multiDrag&&~n&&(k(t,e.options.selectedClass,!1),he.splice(n,1))}},eventProperties:function(){var n=this,o=[],i=[];return he.forEach(function(t){var e;o.push({multiDragElement:t,index:t.sortableIndex}),e=ge&&t!==ce?-1:ge?j(t,":not(."+n.options.selectedClass+")"):j(t),i.push({multiDragElement:t,index:e})}),{items:e(he),clones:[].concat(fe),oldIndicies:o,newIndicies:i}},optionListeners:{multiDragKey:function(t){return"ctrl"===(t=t.toLowerCase())?t="Control":1<t.length&&(t=t.charAt(0).toUpperCase()+t.substr(1)),t}}})}),Ht});
;
//---------------------------------------------------------------------
//
// QR Code Generator for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//
// The word 'QR Code' is registered trademark of
// DENSO WAVE INCORPORATED
//  http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------

var qrcode = function() {

  //---------------------------------------------------------------------
  // qrcode
  //---------------------------------------------------------------------

  /**
   * qrcode
   * @param typeNumber 1 to 40
   * @param errorCorrectionLevel 'L','M','Q','H'
   */
  var qrcode = function(typeNumber, errorCorrectionLevel) {

    var PAD0 = 0xEC;
    var PAD1 = 0x11;

    var _typeNumber = typeNumber;
    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    var _modules = null;
    var _moduleCount = 0;
    var _dataCache = null;
    var _dataList = [];

    var _this = {};

    var makeImpl = function(test, maskPattern) {

      _moduleCount = _typeNumber * 4 + 17;
      _modules = function(moduleCount) {
        var modules = new Array(moduleCount);
        for (var row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (var col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      }(_moduleCount);

      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);

      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }

      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }

      mapData(_dataCache, maskPattern);
    };

    var setupPositionProbePattern = function(row, col) {

      for (var r = -1; r <= 7; r += 1) {

        if (row + r <= -1 || _moduleCount <= row + r) continue;

        for (var c = -1; c <= 7; c += 1) {

          if (col + c <= -1 || _moduleCount <= col + c) continue;

          if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )
              || (0 <= c && c <= 6 && (r == 0 || r == 6) )
              || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };

    var getBestMaskPattern = function() {

      var minLostPoint = 0;
      var pattern = 0;

      for (var i = 0; i < 8; i += 1) {

        makeImpl(true, i);

        var lostPoint = QRUtil.getLostPoint(_this);

        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }

      return pattern;
    };

    var setupTimingPattern = function() {

      for (var r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = (r % 2 == 0);
      }

      for (var c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = (c % 2 == 0);
      }
    };

    var setupPositionAdjustPattern = function() {

      var pos = QRUtil.getPatternPosition(_typeNumber);

      for (var i = 0; i < pos.length; i += 1) {

        for (var j = 0; j < pos.length; j += 1) {

          var row = pos[i];
          var col = pos[j];

          if (_modules[row][col] != null) {
            continue;
          }

          for (var r = -2; r <= 2; r += 1) {

            for (var c = -2; c <= 2; c += 1) {

              if (r == -2 || r == 2 || c == -2 || c == 2
                  || (r == 0 && c == 0) ) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };

    var setupTypeNumber = function(test) {

      var bits = QRUtil.getBCHTypeNumber(_typeNumber);

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
      }
    };

    var setupTypeInfo = function(test, maskPattern) {

      var data = (_errorCorrectionLevel << 3) | maskPattern;
      var bits = QRUtil.getBCHTypeInfo(data);

      // vertical
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }

      // horizontal
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 8) {
          _modules[8][_moduleCount - i - 1] = mod;
        } else if (i < 9) {
          _modules[8][15 - i - 1 + 1] = mod;
        } else {
          _modules[8][15 - i - 1] = mod;
        }
      }

      // fixed module
      _modules[_moduleCount - 8][8] = (!test);
    };

    var mapData = function(data, maskPattern) {

      var inc = -1;
      var row = _moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var maskFunc = QRUtil.getMaskFunction(maskPattern);

      for (var col = _moduleCount - 1; col > 0; col -= 2) {

        if (col == 6) col -= 1;

        while (true) {

          for (var c = 0; c < 2; c += 1) {

            if (_modules[row][col - c] == null) {

              var dark = false;

              if (byteIndex < data.length) {
                dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);
              }

              var mask = maskFunc(row, col - c);

              if (mask) {
                dark = !dark;
              }

              _modules[row][col - c] = dark;
              bitIndex -= 1;

              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }

          row += inc;

          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };

    var createBytes = function(buffer, rsBlocks) {

      var offset = 0;

      var maxDcCount = 0;
      var maxEcCount = 0;

      var dcdata = new Array(rsBlocks.length);
      var ecdata = new Array(rsBlocks.length);

      for (var r = 0; r < rsBlocks.length; r += 1) {

        var dcCount = rsBlocks[r].dataCount;
        var ecCount = rsBlocks[r].totalCount - dcCount;

        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);

        dcdata[r] = new Array(dcCount);

        for (var i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;

        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);

        var modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (var i = 0; i < ecdata[r].length; i += 1) {
          var modIndex = i + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;
        }
      }

      var totalCodeCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalCodeCount += rsBlocks[i].totalCount;
      }

      var data = new Array(totalCodeCount);
      var index = 0;

      for (var i = 0; i < maxDcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < dcdata[r].length) {
            data[index] = dcdata[r][i];
            index += 1;
          }
        }
      }

      for (var i = 0; i < maxEcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < ecdata[r].length) {
            data[index] = ecdata[r][i];
            index += 1;
          }
        }
      }

      return data;
    };

    var createData = function(typeNumber, errorCorrectionLevel, dataList) {

      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);

      var buffer = qrBitBuffer();

      for (var i = 0; i < dataList.length; i += 1) {
        var data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
        data.write(buffer);
      }

      // calc num max data.
      var totalDataCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalDataCount += rsBlocks[i].dataCount;
      }

      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw 'code length overflow. ('
          + buffer.getLengthInBits()
          + '>'
          + totalDataCount * 8
          + ')';
      }

      // end code
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }

      // padding
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }

      // padding
      while (true) {

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }

      return createBytes(buffer, rsBlocks);
    };

    _this.addData = function(data, mode) {

      mode = mode || 'Byte';

      var newData = null;

      switch(mode) {
      case 'Numeric' :
        newData = qrNumber(data);
        break;
      case 'Alphanumeric' :
        newData = qrAlphaNum(data);
        break;
      case 'Byte' :
        newData = qr8BitByte(data);
        break;
      case 'Kanji' :
        newData = qrKanji(data);
        break;
      default :
        throw 'mode:' + mode;
      }

      _dataList.push(newData);
      _dataCache = null;
    };

    _this.isDark = function(row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + ',' + col;
      }
      return _modules[row][col];
    };

    _this.getModuleCount = function() {
      return _moduleCount;
    };

    _this.make = function() {
      if (_typeNumber < 1) {
        var typeNumber = 1;

        for (; typeNumber < 40; typeNumber++) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);
          var buffer = qrBitBuffer();

          for (var i = 0; i < _dataList.length; i++) {
            var data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
            data.write(buffer);
          }

          var totalDataCount = 0;
          for (var i = 0; i < rsBlocks.length; i++) {
            totalDataCount += rsBlocks[i].dataCount;
          }

          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }

        _typeNumber = typeNumber;
      }

      makeImpl(false, getBestMaskPattern() );
    };

    _this.createTableTag = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var qrHtml = '';

      qrHtml += '<table style="';
      qrHtml += ' border-width: 0px; border-style: none;';
      qrHtml += ' border-collapse: collapse;';
      qrHtml += ' padding: 0px; margin: ' + margin + 'px;';
      qrHtml += '">';
      qrHtml += '<tbody>';

      for (var r = 0; r < _this.getModuleCount(); r += 1) {

        qrHtml += '<tr>';

        for (var c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += ' border-width: 0px; border-style: none;';
          qrHtml += ' border-collapse: collapse;';
          qrHtml += ' padding: 0px; margin: 0px;';
          qrHtml += ' width: ' + cellSize + 'px;';
          qrHtml += ' height: ' + cellSize + 'px;';
          qrHtml += ' background-color: ';
          qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';
          qrHtml += ';';
          qrHtml += '"/>';
        }

        qrHtml += '</tr>';
      }

      qrHtml += '</tbody>';
      qrHtml += '</table>';

      return qrHtml;
    };

    _this.createSvgTag = function(cellSize, margin, alt, title) {

      var opts = {};
      if (typeof arguments[0] == 'object') {
        // Called by options.
        opts = arguments[0];
        // overwrite cellSize and margin.
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      // Compose alt property surrogate
      alt = (typeof alt === 'string') ? {text: alt} : alt || {};
      alt.text = alt.text || null;
      alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;

      // Compose title property surrogate
      title = (typeof title === 'string') ? {text: title} : title || {};
      title.text = title.text || null;
      title.id = (title.text) ? title.id || 'qrcode-title' : null;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var c, mc, r, mr, qrSvg='', rect;

      rect = 'l' + cellSize + ',0 0,' + cellSize +
        ' -' + cellSize + ',0 0,-' + cellSize + 'z ';

      qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : '';
      qrSvg += ' viewBox="0 0 ' + size + ' ' + size + '" ';
      qrSvg += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg += (title.text || alt.text) ? ' role="img" aria-labelledby="' +
          escapeXml([title.id, alt.id].join(' ').trim() ) + '"' : '';
      qrSvg += '>';
      qrSvg += (title.text) ? '<title id="' + escapeXml(title.id) + '">' +
          escapeXml(title.text) + '</title>' : '';
      qrSvg += (alt.text) ? '<description id="' + escapeXml(alt.id) + '">' +
          escapeXml(alt.text) + '</description>' : '';
      qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg += '<path d="';

      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c) ) {
            mc = c*cellSize+margin;
            qrSvg += 'M' + mc + ',' + mr + rect;
          }
        }
      }

      qrSvg += '" stroke="transparent" fill="black"/>';
      qrSvg += '</svg>';

      return qrSvg;
    };

    _this.createDataURL = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      return createDataURL(size, size, function(x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          var c = Math.floor( (x - min) / cellSize);
          var r = Math.floor( (y - min) / cellSize);
          return _this.isDark(r, c)? 0 : 1;
        } else {
          return 1;
        }
      } );
    };

    _this.createImgTag = function(cellSize, margin, alt) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;

      var img = '';
      img += '<img';
      img += '\u0020src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += '\u0020width="';
      img += size;
      img += '"';
      img += '\u0020height="';
      img += size;
      img += '"';
      if (alt) {
        img += '\u0020alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += '/>';

      return img;
    };

    var escapeXml = function(s) {
      var escaped = '';
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charAt(i);
        switch(c) {
        case '<': escaped += '&lt;'; break;
        case '>': escaped += '&gt;'; break;
        case '&': escaped += '&amp;'; break;
        case '"': escaped += '&quot;'; break;
        default : escaped += c; break;
        }
      }
      return escaped;
    };

    var _createHalfASCII = function(margin) {
      var cellSize = 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r1, r2, p;

      var blocks = {
        '██': '█',
        '█ ': '▀',
        ' █': '▄',
        '  ': ' '
      };

      var blocksLastLineNoMargin = {
        '██': '▀',
        '█ ': '▀',
        ' █': ' ',
        '  ': ' '
      };

      var ascii = '';
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = '█';

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = ' ';
          }

          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += ' ';
          }
          else {
            p += '█';
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
        }

        ascii += '\n';
      }

      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;

      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }

      cellSize -= 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r, p;

      var white = Array(cellSize+1).join('██');
      var black = Array(cellSize+1).join('  ');

      var ascii = '';
      var line = '';
      for (y = 0; y < size; y += 1) {
        r = Math.floor( (y - min) / cellSize);
        line = '';
        for (x = 0; x < size; x += 1) {
          p = 1;

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          line += p ? white : black;
        }

        for (r = 0; r < cellSize; r += 1) {
          ascii += line + '\n';
        }
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      var length = _this.getModuleCount();
      for (var row = 0; row < length; row++) {
        for (var col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';
          context.fillRect(row * cellSize, col * cellSize, cellSize, cellSize);
        }
      }
    }

    return _this;
  };

  //---------------------------------------------------------------------
  // qrcode.stringToBytes
  //---------------------------------------------------------------------

  qrcode.stringToBytesFuncs = {
    'default' : function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        bytes.push(c & 0xff);
      }
      return bytes;
    }
  };

  qrcode.stringToBytes = qrcode.stringToBytesFuncs['default'];

  //---------------------------------------------------------------------
  // qrcode.createStringToBytes
  //---------------------------------------------------------------------

  /**
   * @param unicodeData base64 string of byte array.
   * [16bit Unicode],[16bit Bytes], ...
   * @param numChars
   */
  qrcode.createStringToBytes = function(unicodeData, numChars) {

    // create conversion map.

    var unicodeMap = function() {

      var bin = base64DecodeInputStream(unicodeData);
      var read = function() {
        var b = bin.read();
        if (b == -1) throw 'eof';
        return b;
      };

      var count = 0;
      var unicodeMap = {};
      while (true) {
        var b0 = bin.read();
        if (b0 == -1) break;
        var b1 = read();
        var b2 = read();
        var b3 = read();
        var k = String.fromCharCode( (b0 << 8) | b1);
        var v = (b2 << 8) | b3;
        unicodeMap[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + ' != ' + numChars;
      }

      return unicodeMap;
    }();

    var unknownChar = '?'.charCodeAt(0);

    return function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          var b = unicodeMap[s.charAt(i)];
          if (typeof b == 'number') {
            if ( (b & 0xff) == b) {
              // 1byte
              bytes.push(b);
            } else {
              // 2bytes
              bytes.push(b >>> 8);
              bytes.push(b & 0xff);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };

  //---------------------------------------------------------------------
  // QRMode
  //---------------------------------------------------------------------

  var QRMode = {
    MODE_NUMBER :    1 << 0,
    MODE_ALPHA_NUM : 1 << 1,
    MODE_8BIT_BYTE : 1 << 2,
    MODE_KANJI :     1 << 3
  };

  //---------------------------------------------------------------------
  // QRErrorCorrectionLevel
  //---------------------------------------------------------------------

  var QRErrorCorrectionLevel = {
    L : 1,
    M : 0,
    Q : 3,
    H : 2
  };

  //---------------------------------------------------------------------
  // QRMaskPattern
  //---------------------------------------------------------------------

  var QRMaskPattern = {
    PATTERN000 : 0,
    PATTERN001 : 1,
    PATTERN010 : 2,
    PATTERN011 : 3,
    PATTERN100 : 4,
    PATTERN101 : 5,
    PATTERN110 : 6,
    PATTERN111 : 7
  };

  //---------------------------------------------------------------------
  // QRUtil
  //---------------------------------------------------------------------

  var QRUtil = function() {

    var PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);
    var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);
    var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

    var _this = {};

    var getBCHDigit = function(data) {
      var digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };

    _this.getBCHTypeInfo = function(data) {
      var d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );
      }
      return ( (data << 10) | d) ^ G15_MASK;
    };

    _this.getBCHTypeNumber = function(data) {
      var d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );
      }
      return (data << 12) | d;
    };

    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };

    _this.getMaskFunction = function(maskPattern) {

      switch (maskPattern) {

      case QRMaskPattern.PATTERN000 :
        return function(i, j) { return (i + j) % 2 == 0; };
      case QRMaskPattern.PATTERN001 :
        return function(i, j) { return i % 2 == 0; };
      case QRMaskPattern.PATTERN010 :
        return function(i, j) { return j % 3 == 0; };
      case QRMaskPattern.PATTERN011 :
        return function(i, j) { return (i + j) % 3 == 0; };
      case QRMaskPattern.PATTERN100 :
        return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };
      case QRMaskPattern.PATTERN101 :
        return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };
      case QRMaskPattern.PATTERN110 :
        return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };
      case QRMaskPattern.PATTERN111 :
        return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };

      default :
        throw 'bad maskPattern:' + maskPattern;
      }
    };

    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      var a = qrPolynomial([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );
      }
      return a;
    };

    _this.getLengthInBits = function(mode, type) {

      if (1 <= type && type < 10) {

        // 1 - 9

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 10;
        case QRMode.MODE_ALPHA_NUM : return 9;
        case QRMode.MODE_8BIT_BYTE : return 8;
        case QRMode.MODE_KANJI     : return 8;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 27) {

        // 10 - 26

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 12;
        case QRMode.MODE_ALPHA_NUM : return 11;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 10;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 41) {

        // 27 - 40

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 14;
        case QRMode.MODE_ALPHA_NUM : return 13;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 12;
        default :
          throw 'mode:' + mode;
        }

      } else {
        throw 'type:' + type;
      }
    };

    _this.getLostPoint = function(qrcode) {

      var moduleCount = qrcode.getModuleCount();

      var lostPoint = 0;

      // LEVEL1

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount; col += 1) {

          var sameCount = 0;
          var dark = qrcode.isDark(row, col);

          for (var r = -1; r <= 1; r += 1) {

            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }

            for (var c = -1; c <= 1; c += 1) {

              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }

              if (r == 0 && c == 0) {
                continue;
              }

              if (dark == qrcode.isDark(row + r, col + c) ) {
                sameCount += 1;
              }
            }
          }

          if (sameCount > 5) {
            lostPoint += (3 + sameCount - 5);
          }
        }
      };

      // LEVEL2

      for (var row = 0; row < moduleCount - 1; row += 1) {
        for (var col = 0; col < moduleCount - 1; col += 1) {
          var count = 0;
          if (qrcode.isDark(row, col) ) count += 1;
          if (qrcode.isDark(row + 1, col) ) count += 1;
          if (qrcode.isDark(row, col + 1) ) count += 1;
          if (qrcode.isDark(row + 1, col + 1) ) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }

      // LEVEL3

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row, col + 1)
              &&  qrcode.isDark(row, col + 2)
              &&  qrcode.isDark(row, col + 3)
              &&  qrcode.isDark(row, col + 4)
              && !qrcode.isDark(row, col + 5)
              &&  qrcode.isDark(row, col + 6) ) {
            lostPoint += 40;
          }
        }
      }

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount - 6; row += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row + 1, col)
              &&  qrcode.isDark(row + 2, col)
              &&  qrcode.isDark(row + 3, col)
              &&  qrcode.isDark(row + 4, col)
              && !qrcode.isDark(row + 5, col)
              &&  qrcode.isDark(row + 6, col) ) {
            lostPoint += 40;
          }
        }
      }

      // LEVEL4

      var darkCount = 0;

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount; row += 1) {
          if (qrcode.isDark(row, col) ) {
            darkCount += 1;
          }
        }
      }

      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;

      return lostPoint;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // QRMath
  //---------------------------------------------------------------------

  var QRMath = function() {

    var EXP_TABLE = new Array(256);
    var LOG_TABLE = new Array(256);

    // initialize tables
    for (var i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (var i = 8; i < 256; i += 1) {
      EXP_TABLE[i] = EXP_TABLE[i - 4]
        ^ EXP_TABLE[i - 5]
        ^ EXP_TABLE[i - 6]
        ^ EXP_TABLE[i - 8];
    }
    for (var i = 0; i < 255; i += 1) {
      LOG_TABLE[EXP_TABLE[i] ] = i;
    }

    var _this = {};

    _this.glog = function(n) {

      if (n < 1) {
        throw 'glog(' + n + ')';
      }

      return LOG_TABLE[n];
    };

    _this.gexp = function(n) {

      while (n < 0) {
        n += 255;
      }

      while (n >= 256) {
        n -= 255;
      }

      return EXP_TABLE[n];
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrPolynomial
  //---------------------------------------------------------------------

  function qrPolynomial(num, shift) {

    if (typeof num.length == 'undefined') {
      throw num.length + '/' + shift;
    }

    var _num = function() {
      var offset = 0;
      while (offset < num.length && num[offset] == 0) {
        offset += 1;
      }
      var _num = new Array(num.length - offset + shift);
      for (var i = 0; i < num.length - offset; i += 1) {
        _num[i] = num[i + offset];
      }
      return _num;
    }();

    var _this = {};

    _this.getAt = function(index) {
      return _num[index];
    };

    _this.getLength = function() {
      return _num.length;
    };

    _this.multiply = function(e) {

      var num = new Array(_this.getLength() + e.getLength() - 1);

      for (var i = 0; i < _this.getLength(); i += 1) {
        for (var j = 0; j < e.getLength(); j += 1) {
          num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );
        }
      }

      return qrPolynomial(num, 0);
    };

    _this.mod = function(e) {

      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }

      var ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );

      var num = new Array(_this.getLength() );
      for (var i = 0; i < _this.getLength(); i += 1) {
        num[i] = _this.getAt(i);
      }

      for (var i = 0; i < e.getLength(); i += 1) {
        num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);
      }

      // recursive call
      return qrPolynomial(num, 0).mod(e);
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // QRRSBlock
  //---------------------------------------------------------------------

  var QRRSBlock = function() {

    var RS_BLOCK_TABLE = [

      // L
      // M
      // Q
      // H

      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],

      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],

      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],

      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],

      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],

      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],

      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],

      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],

      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],

      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],

      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],

      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],

      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],

      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],

      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],

      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],

      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],

      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],

      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],

      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],

      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],

      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],

      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],

      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],

      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],

      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],

      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],

      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],

      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],

      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],

      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],

      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],

      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],

      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],

      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],

      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],

      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],

      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],

      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],

      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];

    var qrRSBlock = function(totalCount, dataCount) {
      var _this = {};
      _this.totalCount = totalCount;
      _this.dataCount = dataCount;
      return _this;
    };

    var _this = {};

    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {

      switch(errorCorrectionLevel) {
      case QRErrorCorrectionLevel.L :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
      case QRErrorCorrectionLevel.M :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
      case QRErrorCorrectionLevel.Q :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
      case QRErrorCorrectionLevel.H :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
      default :
        return undefined;
      }
    };

    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {

      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);

      if (typeof rsBlock == 'undefined') {
        throw 'bad rs block @ typeNumber:' + typeNumber +
            '/errorCorrectionLevel:' + errorCorrectionLevel;
      }

      var length = rsBlock.length / 3;

      var list = [];

      for (var i = 0; i < length; i += 1) {

        var count = rsBlock[i * 3 + 0];
        var totalCount = rsBlock[i * 3 + 1];
        var dataCount = rsBlock[i * 3 + 2];

        for (var j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount) );
        }
      }

      return list;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrBitBuffer
  //---------------------------------------------------------------------

  var qrBitBuffer = function() {

    var _buffer = [];
    var _length = 0;

    var _this = {};

    _this.getBuffer = function() {
      return _buffer;
    };

    _this.getAt = function(index) {
      var bufIndex = Math.floor(index / 8);
      return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
    };

    _this.put = function(num, length) {
      for (var i = 0; i < length; i += 1) {
        _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
      }
    };

    _this.getLengthInBits = function() {
      return _length;
    };

    _this.putBit = function(bit) {

      var bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }

      if (bit) {
        _buffer[bufIndex] |= (0x80 >>> (_length % 8) );
      }

      _length += 1;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrNumber
  //---------------------------------------------------------------------

  var qrNumber = function(data) {

    var _mode = QRMode.MODE_NUMBER;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var data = _data;

      var i = 0;

      while (i + 2 < data.length) {
        buffer.put(strToNum(data.substring(i, i + 3) ), 10);
        i += 3;
      }

      if (i < data.length) {
        if (data.length - i == 1) {
          buffer.put(strToNum(data.substring(i, i + 1) ), 4);
        } else if (data.length - i == 2) {
          buffer.put(strToNum(data.substring(i, i + 2) ), 7);
        }
      }
    };

    var strToNum = function(s) {
      var num = 0;
      for (var i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i) );
      }
      return num;
    };

    var chatToNum = function(c) {
      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      }
      throw 'illegal char :' + c;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrAlphaNum
  //---------------------------------------------------------------------

  var qrAlphaNum = function(data) {

    var _mode = QRMode.MODE_ALPHA_NUM;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var s = _data;

      var i = 0;

      while (i + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i) ) * 45 +
          getCode(s.charAt(i + 1) ), 11);
        i += 2;
      }

      if (i < s.length) {
        buffer.put(getCode(s.charAt(i) ), 6);
      }
    };

    var getCode = function(c) {

      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      } else if ('A' <= c && c <= 'Z') {
        return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
      } else {
        switch (c) {
        case ' ' : return 36;
        case '$' : return 37;
        case '%' : return 38;
        case '*' : return 39;
        case '+' : return 40;
        case '-' : return 41;
        case '.' : return 42;
        case '/' : return 43;
        case ':' : return 44;
        default :
          throw 'illegal char :' + c;
        }
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qr8BitByte
  //---------------------------------------------------------------------

  var qr8BitByte = function(data) {

    var _mode = QRMode.MODE_8BIT_BYTE;
    var _data = data;
    var _bytes = qrcode.stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _bytes.length;
    };

    _this.write = function(buffer) {
      for (var i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrKanji
  //---------------------------------------------------------------------

  var qrKanji = function(data) {

    var _mode = QRMode.MODE_KANJI;
    var _data = data;

    var stringToBytes = qrcode.stringToBytesFuncs['SJIS'];
    if (!stringToBytes) {
      throw 'sjis not supported.';
    }
    !function(c, code) {
      // self test for sjis support.
      var test = stringToBytes(c);
      if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {
        throw 'sjis not supported.';
      }
    }('\u53cb', 0x9746);

    var _bytes = stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };

    _this.write = function(buffer) {

      var data = _bytes;

      var i = 0;

      while (i + 1 < data.length) {

        var c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);

        if (0x8140 <= c && c <= 0x9FFC) {
          c -= 0x8140;
        } else if (0xE040 <= c && c <= 0xEBBF) {
          c -= 0xC140;
        } else {
          throw 'illegal char at ' + (i + 1) + '/' + c;
        }

        c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);

        buffer.put(c, 13);

        i += 2;
      }

      if (i < data.length) {
        throw 'illegal char at ' + (i + 1);
      }
    };

    return _this;
  };

  //=====================================================================
  // GIF Support etc.
  //

  //---------------------------------------------------------------------
  // byteArrayOutputStream
  //---------------------------------------------------------------------

  var byteArrayOutputStream = function() {

    var _bytes = [];

    var _this = {};

    _this.writeByte = function(b) {
      _bytes.push(b & 0xff);
    };

    _this.writeShort = function(i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };

    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (var i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };

    _this.writeString = function(s) {
      for (var i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i) );
      }
    };

    _this.toByteArray = function() {
      return _bytes;
    };

    _this.toString = function() {
      var s = '';
      s += '[';
      for (var i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ',';
        }
        s += _bytes[i];
      }
      s += ']';
      return s;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64EncodeOutputStream
  //---------------------------------------------------------------------

  var base64EncodeOutputStream = function() {

    var _buffer = 0;
    var _buflen = 0;
    var _length = 0;
    var _base64 = '';

    var _this = {};

    var writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 0x3f) );
    };

    var encode = function(n) {
      if (n < 0) {
        // error.
      } else if (n < 26) {
        return 0x41 + n;
      } else if (n < 52) {
        return 0x61 + (n - 26);
      } else if (n < 62) {
        return 0x30 + (n - 52);
      } else if (n == 62) {
        return 0x2b;
      } else if (n == 63) {
        return 0x2f;
      }
      throw 'n:' + n;
    };

    _this.writeByte = function(n) {

      _buffer = (_buffer << 8) | (n & 0xff);
      _buflen += 8;
      _length += 1;

      while (_buflen >= 6) {
        writeEncoded(_buffer >>> (_buflen - 6) );
        _buflen -= 6;
      }
    };

    _this.flush = function() {

      if (_buflen > 0) {
        writeEncoded(_buffer << (6 - _buflen) );
        _buffer = 0;
        _buflen = 0;
      }

      if (_length % 3 != 0) {
        // padding
        var padlen = 3 - _length % 3;
        for (var i = 0; i < padlen; i += 1) {
          _base64 += '=';
        }
      }
    };

    _this.toString = function() {
      return _base64;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64DecodeInputStream
  //---------------------------------------------------------------------

  var base64DecodeInputStream = function(str) {

    var _str = str;
    var _pos = 0;
    var _buffer = 0;
    var _buflen = 0;

    var _this = {};

    _this.read = function() {

      while (_buflen < 8) {

        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw 'unexpected end of file./' + _buflen;
        }

        var c = _str.charAt(_pos);
        _pos += 1;

        if (c == '=') {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\s$/) ) {
          // ignore if whitespace.
          continue;
        }

        _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );
        _buflen += 6;
      }

      var n = (_buffer >>> (_buflen - 8) ) & 0xff;
      _buflen -= 8;
      return n;
    };

    var decode = function(c) {
      if (0x41 <= c && c <= 0x5a) {
        return c - 0x41;
      } else if (0x61 <= c && c <= 0x7a) {
        return c - 0x61 + 26;
      } else if (0x30 <= c && c <= 0x39) {
        return c - 0x30 + 52;
      } else if (c == 0x2b) {
        return 62;
      } else if (c == 0x2f) {
        return 63;
      } else {
        throw 'c:' + c;
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // gifImage (B/W)
  //---------------------------------------------------------------------

  var gifImage = function(width, height) {

    var _width = width;
    var _height = height;
    var _data = new Array(width * height);

    var _this = {};

    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };

    _this.write = function(out) {

      //---------------------------------
      // GIF Signature

      out.writeString('GIF87a');

      //---------------------------------
      // Screen Descriptor

      out.writeShort(_width);
      out.writeShort(_height);

      out.writeByte(0x80); // 2bit
      out.writeByte(0);
      out.writeByte(0);

      //---------------------------------
      // Global Color Map

      // black
      out.writeByte(0x00);
      out.writeByte(0x00);
      out.writeByte(0x00);

      // white
      out.writeByte(0xff);
      out.writeByte(0xff);
      out.writeByte(0xff);

      //---------------------------------
      // Image Descriptor

      out.writeString(',');
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);

      //---------------------------------
      // Local Color Map

      //---------------------------------
      // Raster Data

      var lzwMinCodeSize = 2;
      var raster = getLZWRaster(lzwMinCodeSize);

      out.writeByte(lzwMinCodeSize);

      var offset = 0;

      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }

      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0x00);

      //---------------------------------
      // GIF Terminator
      out.writeString(';');
    };

    var bitOutputStream = function(out) {

      var _out = out;
      var _bitLength = 0;
      var _bitBuffer = 0;

      var _this = {};

      _this.write = function(data, length) {

        if ( (data >>> length) != 0) {
          throw 'length over';
        }

        while (_bitLength + length >= 8) {
          _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );
          length -= (8 - _bitLength);
          data >>>= (8 - _bitLength);
          _bitBuffer = 0;
          _bitLength = 0;
        }

        _bitBuffer = (data << _bitLength) | _bitBuffer;
        _bitLength = _bitLength + length;
      };

      _this.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };

      return _this;
    };

    var getLZWRaster = function(lzwMinCodeSize) {

      var clearCode = 1 << lzwMinCodeSize;
      var endCode = (1 << lzwMinCodeSize) + 1;
      var bitLength = lzwMinCodeSize + 1;

      // Setup LZWTable
      var table = lzwTable();

      for (var i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i) );
      }
      table.add(String.fromCharCode(clearCode) );
      table.add(String.fromCharCode(endCode) );

      var byteOut = byteArrayOutputStream();
      var bitOut = bitOutputStream(byteOut);

      // clear code
      bitOut.write(clearCode, bitLength);

      var dataIndex = 0;

      var s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;

      while (dataIndex < _data.length) {

        var c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;

        if (table.contains(s + c) ) {

          s = s + c;

        } else {

          bitOut.write(table.indexOf(s), bitLength);

          if (table.size() < 0xfff) {

            if (table.size() == (1 << bitLength) ) {
              bitLength += 1;
            }

            table.add(s + c);
          }

          s = c;
        }
      }

      bitOut.write(table.indexOf(s), bitLength);

      // end code
      bitOut.write(endCode, bitLength);

      bitOut.flush();

      return byteOut.toByteArray();
    };

    var lzwTable = function() {

      var _map = {};
      var _size = 0;

      var _this = {};

      _this.add = function(key) {
        if (_this.contains(key) ) {
          throw 'dup key:' + key;
        }
        _map[key] = _size;
        _size += 1;
      };

      _this.size = function() {
        return _size;
      };

      _this.indexOf = function(key) {
        return _map[key];
      };

      _this.contains = function(key) {
        return typeof _map[key] != 'undefined';
      };

      return _this;
    };

    return _this;
  };

  var createDataURL = function(width, height, getPixel) {
    var gif = gifImage(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y) );
      }
    }

    var b = byteArrayOutputStream();
    gif.write(b);

    var base64 = base64EncodeOutputStream();
    var bytes = b.toByteArray();
    for (var i = 0; i < bytes.length; i += 1) {
      base64.writeByte(bytes[i]);
    }
    base64.flush();

    return 'data:image/gif;base64,' + base64;
  };

  //---------------------------------------------------------------------
  // returns qrcode function.

  return qrcode;
}();

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();

(function (factory) {
  if (typeof define === 'function' && define.amd) {
      define([], factory);
  } else if (typeof exports === 'object') {
      module.exports = factory();
  }
}(function () {
    return qrcode;
}));

;
/* eslint-disable */
/* Ширины базовых шрифтов PDF (Helvetica), тысячные доли кегля, коды WinAnsi 32..255.
   Сняты из метрик шрифта; нужны, чтобы считать ширину строки для выравнивания вправо. */
window.EXDED_PDF_WIDTHS = {
  reg: [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,0,556,278,222,556,333,1000,556,556,333,1000,667,333,1000,278,611,278,278,222,222,333,333,350,556,1000,333,1000,500,333,944,278,500,667,278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,333,400,584,333,333,333,556,537,278,333,333,365,556,834,834,834,611,667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500],
  bold: [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584,0,556,278,278,556,500,1000,556,556,333,1000,667,333,1000,278,611,278,278,278,278,500,500,350,556,1000,333,1000,556,333,944,278,500,667,278,333,556,556,556,556,280,556,333,737,370,556,584,333,737,333,400,584,333,333,333,611,556,278,333,333,365,556,834,834,834,611,722,722,722,722,722,722,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,556,556,556,556,556,278,278,278,278,611,611,611,611,611,611,611,584,611,611,611,611,611,556,611,556],
};

;
'use strict';

/* ===================================================================
   EXDED — документы: Angebot и Proforma-Rechnung.
   Собираются прямо в браузере: из позиций сделки получается готовый PDF,
   который отдаётся системному меню «Поделиться».
   Разметка снята с образцов AG0007 и PF0007 до координаты.
   ⛔ Rechnung здесь не делается и делаться не будет: §14 UStG требует
   строгой нумерации без пропусков и хранения 10 лет — счёт выписывается руками.
   =================================================================== */

window.ExdedDocs = (() => {
  /* ---------- Продавец: одно место на все документы ---------- */
  const SELLER = {
    brand: 'EXDED',
    name: 'BOKODER UG (haftungsbeschränkt)',
    street: 'Rayskistraße 11',
    zip: '01219',
    city: 'Dresden',
    phone: 'Tel. +49 1525 3038072',
    email: 'info@exded.com',
    site: 'exded.com',
    ceo: 'Geschäftsführer: Borys Khomenko',
    register: 'HRB 43057 · Amtsgericht Dresden',
    /* ⭐22.09.2026. Банковские реквизиты и Steuernummer здесь больше НЕ лежат.
       Репозиторий на GitHub открытый — всё, что попало в assets/app.js, читает кто угодно.
       Теперь их приносит база после входа: таблица crm_settings, ключ seller_bank,
       функция seller_bank() (файл 6_rekvizity-dokumentov.sql). Кладёт их сюда
       setSellerBank(), зовёт app.js сразу после входа.
       ⛔ Не вписывать значения обратно в код: ни сюда, ни в проверки. */
    /* ⭐03.11.2026 (этап 3). USt-IdNr. тоже приходит из базы (тот же ключ seller_bank, поле ustId,
       строка целиком: «USt-IdNr. DE…»). В коде её больше нет — история репозитория очищена. */
    ustId: '',
    taxNo: '',
    bankName: '',
    iban: '',
    bic: '',
  };
  const BANK_POLYA = ['bankName', 'iban', 'bic', 'taxNo', 'ustId'];
  const BANK_NET = 'Реквизиты для документов не пришли из базы. Обновите страницу или войдите заново: без банковских данных документ печатать нельзя.';
  /* Возвращает true, когда все пять полей на месте. */
  function setSellerBank(v) {
    if (!v || typeof v !== 'object') return false;
    for (const k of BANK_POLYA) {
      const x = v[k];
      SELLER[k] = (x === null || x === undefined) ? '' : String(x).trim();
    }
    return bankOk();
  }
  function bankOk() {
    return BANK_POLYA.every((k) => String(SELLER[k] || '').trim() !== '');
  }
  const ibanPlain = () => SELLER.iban.replace(/\s+/g, '');

  /* Фирменный знак в шапке. Источник тот же, что у интерфейса и значков —
     window.EXDED_BRAND (его кладёт сборка из exded-logo-transparent-512.png).
     В PDF знак идёт маской: один бит на точку, краска — цвет из op.color.
     Нет константы (docs.js подключили отдельно) — шапка просто без знака. */
  const brandMark = () => {
    const b = (window.EXDED_BRAND || {}).pdf;
    return b && b.mask && b.w && b.h ? b : null;
  };
  function maskBytes(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
    return out;
  }

  const VAT = 0.19;

  /* ---------- Цвета образца ---------- */
  const C = {
    ink: '#1a1a1a', ink2: '#333333', ink3: '#555555', mute: '#666666',
    grey: '#888888', light: '#999999', white: '#ffffff',
    head: '#262626', paper: '#f4f2ef', line: '#d9d7d5', hair: '#e5e3df',
    rule: '#dddddd', orange: '#ff8234', green: '#8fac58',
  };

  /* ---------- Числа, деньги, даты ---------- */
  const r2 = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;
  // Каталог магазина отдаёт цены с НДС. В документах база — нетто.
  const netFromGross = (gross) => r2(Number(gross) / (1 + VAT));
  const moneyDE = (n) => {
    const v = Math.abs(r2(n)).toFixed(2).split('.');
    return (Number(n) < 0 ? '-' : '') + v[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',' + v[1] + ' €';
  };
  const dateDE = (d) => {
    const p = new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', day: '2-digit', month: '2-digit', year: 'numeric' }).formatToParts(d);
    const g = (t) => (p.find((x) => x.type === t) || {}).value || '';
    return `${g('day')}.${g('month')}.${g('year')}`;
  };
  const addDays = (d, n) => new Date(d.getTime() + n * 86400000);

  /* ---------- Итоги ---------- */
  /* Каждая позиция округляется до 2 знаков.
     ⭐22.09.2026. НДС строки может прийти готовым числом (поле vat): CRM считает его
     от БРУТТО, как магазин, и тогда брутто документа в точности равно цене магазина.
     ⚠️Если ни у одной строки поля vat нет — это документ, выпущенный до 22.09.2026:
     считаем по-старому, от суммы нетто, иначе он пересобрался бы другим. */
  function totals(items) {
    const rows = items.map((it) => {
      const qty = Number(it.qty) > 0 ? Number(it.qty) : 1;
      const fin = (v) => typeof v === 'number' && Number.isFinite(v);
      // договорная цена по сделке, если вписана; иначе каталожная
      const own = fin(it.price) ? it.price : null;
      const list = fin(it.list_price) ? it.list_price : null;
      const raw = own !== null ? own : (list !== null ? list : 0);
      const toNet = (v) => (it.gross === false ? r2(v) : netFromGross(v));
      const unit = toNet(raw);
      // зачёркнутая каталожная — только когда договорная действительно ниже
      const was = own !== null && list !== null && own < list ? toNet(list) : null;
      return { name: String(it.name || ''), note: String(it.note || ''), qty, unit, was, sum: r2(unit * qty), vat: fin(it.vat) ? r2(it.vat) : null };
    });
    const net = r2(rows.reduce((a, x) => a + x.sum, 0));
    const postrochno = rows.some((x) => x.vat !== null);
    const vat = postrochno
      ? r2(rows.reduce((a, x) => a + (x.vat === null ? r2(x.sum * VAT) : x.vat), 0))
      : r2(net * VAT);
    return { rows, net, vat, total: r2(net + vat) };
  }

  /* ---------- Схемы оплаты ---------- */
  const PLANS = {
    '100': { key: '100', label: '100 %', parts: [100] },
    '70/30': { key: '70/30', label: '70 / 30', parts: [70, 30] },
    '60/40': { key: '60/40', label: '60 / 40', parts: [60, 40] },
    '50/50': { key: '50/50', label: '50 / 50', parts: [50, 50] },
  };
  function planParts(key, custom) {
    if (key === 'custom') {
      const a = Math.min(100, Math.max(1, Math.round(Number(custom) || 50)));
      return a >= 100 ? [100] : [a, 100 - a];
    }
    return (PLANS[key] || PLANS['100']).parts;
  }
  // Суммы частей: последняя добирает остаток, чтобы сумма сошлась до цента
  function planAmounts(total, parts) {
    const out = [];
    let left = r2(total);
    parts.forEach((p, i) => {
      const amount = i === parts.length - 1 ? left : r2(total * p / 100);
      out.push({ percent: p, amount });
      left = r2(left - amount);
    });
    return out;
  }

  /* ---------- Girocode (EPC069-12) ---------- */
  function giroPayload(amount, purpose) {
    return [
      'BCD', '002', '1', 'SCT', SELLER.bic, SELLER.name, ibanPlain(),
      'EUR' + r2(amount).toFixed(2), '', '', String(purpose || ''),
    ].join('\n');
  }
  function qrMatrix(text) {
    if (typeof qrcode !== 'function') return null;
    qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8'];   // EPC требует UTF-8
    const q = qrcode(0, 'M');
    q.addData(String(text), 'Byte');
    q.make();
    const n = q.getModuleCount();
    const rows = [];
    for (let y = 0; y < n; y += 1) {
      const row = [];
      for (let x = 0; x < n; x += 1) row.push(q.isDark(y, x) ? 1 : 0);
      rows.push(row);
    }
    return rows;
  }

  /* ===================================================================
     Маленький писатель PDF. Базовый шрифт Helvetica: он есть в каждом
     просмотрщике, встраивать ничего не нужно, немецкие буквы и € берутся
     из кодировки WinAnsi. Ширины букв — в pdf-widths.js, по ним считается
     выравнивание вправо и перенос строк.
     =================================================================== */
  const PAGE = { w: 595.28, h: 841.89 };
  const WIDTHS = () => (window.EXDED_PDF_WIDTHS || { reg: [], bold: [] });

  // Юникод -> код WinAnsi. Латиница и Latin-1 совпадают, остальное по таблице.
  const WIN = {
    0x20ac: 0x80, 0x201a: 0x82, 0x0192: 0x83, 0x201e: 0x84, 0x2026: 0x85, 0x2020: 0x86,
    0x2021: 0x87, 0x02c6: 0x88, 0x2030: 0x89, 0x0160: 0x8a, 0x2039: 0x8b, 0x0152: 0x8c,
    0x017d: 0x8e, 0x2018: 0x91, 0x2019: 0x92, 0x201c: 0x93, 0x201d: 0x94, 0x2022: 0x95,
    0x2013: 0x96, 0x2014: 0x97, 0x02dc: 0x98, 0x2122: 0x99, 0x0161: 0x9a, 0x203a: 0x9b,
    0x0153: 0x9c, 0x017e: 0x9e, 0x0178: 0x9f, 0x00a0: 0x20,
  };
  // Шрифт документа — встроенная Helvetica с кодировкой WinAnsi: кириллицы в ней нет.
  // ⚠️ Подменять неизвестный знак на «?» молча нельзя: 18.09.2026 так уехала к клиенту
  // тема «?????? ? ?????, 18 ????». Поэтому всё, что не влезло в WinAnsi, копится
  // и возвращается из build() в doc.unsupported — приложение об этом кричит.
  const winOk = (c) => (c >= 0x20 && c <= 0x7e) || WIN[c] !== undefined || (c >= 0xa0 && c <= 0xff);
  let badChars = null;
  function winCode(ch) {
    const c = ch.codePointAt(0);
    if (c >= 0x20 && c <= 0x7e) return c;
    if (WIN[c] !== undefined) return WIN[c];
    if (c >= 0xa0 && c <= 0xff) return c;
    if (badChars) badChars.add(ch);
    return 0x3f;   // '?'
  }
  /** Какие знаки текста шрифт документа не возьмёт. Пустой список — можно печатать. */
  function unsupported(text) {
    const out = [];
    for (const ch of String(text === undefined || text === null ? '' : text)) {
      if (!winOk(ch.codePointAt(0)) && out.indexOf(ch) === -1) out.push(ch);
    }
    return out;
  }
  function textWidth(text, size, bold) {
    const w = bold ? WIDTHS().bold : WIDTHS().reg;
    let sum = 0;
    for (const ch of String(text)) {
      const code = winCode(ch);
      sum += w[code - 32] || 500;
    }
    return sum * size / 1000;
  }
  // Перенос по словам под заданную ширину
  function wrap(text, size, bold, maxWidth) {
    const words = String(text).split(/\s+/).filter(Boolean);
    const lines = [];
    let cur = '';
    for (const word of words) {
      const probe = cur ? cur + ' ' + word : word;
      if (cur && textWidth(probe, size, bold) > maxWidth) { lines.push(cur); cur = word; } else cur = probe;
    }
    if (cur) lines.push(cur);
    return lines.length ? lines : [''];
  }

  /* Перенос текста, часть которого жирная: на выходе строки из кусочков */
  function wrapRuns(runs, size, maxWidth) {
    const lines = [[]];
    let width = 0;
    for (const run of runs) {
      const words = String(run.text).split(' ');
      words.forEach((word, i) => {
        const piece = (i === 0 ? '' : ' ') + word;
        if (!piece) return;
        const w = textWidth(piece, size, run.bold);
        if (width + w > maxWidth && width > 0) {
          lines.push([]);
          width = 0;
          const bare = word;
          if (bare) { lines[lines.length - 1].push({ text: bare, bold: run.bold }); width = textWidth(bare, size, run.bold); }
          return;
        }
        const line = lines[lines.length - 1];
        const last = line[line.length - 1];
        if (last && last.bold === run.bold) last.text += piece;
        else line.push({ text: piece, bold: run.bold });
        width += w;
      });
    }
    return lines.filter((l) => l.length);
  }
  /* ⭐03.11.2026 (этап iOS, v27). После «€ » посреди строки — отдельный кусок, сдвинутый на EURO_LUFT:
     у Helvetica от Apple (iPhone, Mac) знак € шире своей клетки и съедал следующий пробел —
     в Proforma читалось «3.562,80 €nach». В остальных просмотрщиках 1,5 pt не заметны. */
  const EURO_LUFT = 1.5;
  function runLineOps(line, x, y, size, color) {
    const ops = [];
    let cx = x;
    for (const part of line) {
      const kuski = String(part.text).split(/(?<=€ )(?=\S)/);
      kuski.forEach((text, i) => {
        if (i > 0) cx += EURO_LUFT;
        ops.push({ t: 'text', x: cx, y, size, bold: part.bold, color, text });
        cx += textWidth(text, size, part.bold);
      });
    }
    return ops;
  }

  const hex2rgb = (h) => {
    const n = parseInt(String(h).replace('#', ''), 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  };
  const f3 = (n) => (Math.round(n * 1000) / 1000).toString();

  function escapePdf(text) {
    let out = '';
    for (const ch of String(text)) {
      const code = winCode(ch);
      if (code === 0x28 || code === 0x29 || code === 0x5c) out += '\\' + String.fromCharCode(code);
      else if (code < 32 || code > 126) out += '\\' + code.toString(8).padStart(3, '0');
      else out += String.fromCharCode(code);
    }
    return out;
  }

  /* Операции страницы: rect, line, text, qr. y везде считается сверху,
     как на бумаге; в координаты PDF переводим один раз, при сборке. */
  function render(ops) {
    const out = [];
    let fill = null;
    const setFill = (hex) => { if (fill !== hex) { const c = hex2rgb(hex); out.push(`${f3(c[0])} ${f3(c[1])} ${f3(c[2])} rg`); fill = hex; } };
    for (const op of ops) {
      if (!op) continue;
      if (op.t === 'rect') {
        setFill(op.fill);
        out.push(`${f3(op.x)} ${f3(PAGE.h - op.y - op.h)} ${f3(op.w)} ${f3(op.h)} re f`);
      } else if (op.t === 'line') {
        const c = hex2rgb(op.color);
        out.push(`${f3(c[0])} ${f3(c[1])} ${f3(c[2])} RG ${f3(op.w || 0.5)} w`);
        out.push(`${f3(op.x)} ${f3(PAGE.h - op.y)} m ${f3(op.x + op.len)} ${f3(PAGE.h - op.y)} l S`);
      } else if (op.t === 'qr') {
        setFill(op.color || '#000000');
        const n = op.rows.length;
        const step = op.size / n;
        for (let y = 0; y < n; y += 1) {
          let x = 0;
          while (x < n) {
            if (!op.rows[y][x]) { x += 1; continue; }
            let run = 1;
            while (x + run < n && op.rows[y][x + run]) run += 1;
            out.push(`${f3(op.x + x * step)} ${f3(PAGE.h - op.y - (y + 1) * step)} ${f3(run * step + 0.02)} ${f3(step + 0.02)} re f`);
            x += run;
          }
        }
      } else if (op.t === 'img') {
        setFill(op.color || C.ink);
        out.push('q');
        out.push(`${f3(op.w)} 0 0 ${f3(op.h)} ${f3(op.x)} ${f3(PAGE.h - op.y - op.h)} cm`);
        out.push('/Im0 Do');
        out.push('Q');
      } else if (op.t === 'text') {
        const text = String(op.text === undefined ? '' : op.text);
        if (!text) continue;
        setFill(op.color || C.ink);
        let x = op.x;
        if (op.align === 'right') x = op.x - textWidth(text, op.size, op.bold);
        else if (op.align === 'center') x = op.x - textWidth(text, op.size, op.bold) / 2;
        out.push('BT');
        out.push(`/${op.bold ? 'F2' : 'F1'} ${f3(op.size)} Tf`);
        if (op.spacing) out.push(`${f3(op.spacing)} Tc`);
        out.push(`1 0 0 1 ${f3(x)} ${f3(PAGE.h - op.y)} Tm`);
        out.push(`(${escapePdf(text)}) Tj`);
        if (op.spacing) out.push('0 Tc');
        out.push('ET');
      }
    }
    return out.join('\n');
  }

  /* ⭐22.09.2026. Листов может быть несколько.
     Раньше объектов в файле было ровно восемь и лист ровно один: длинная таблица
     просто уезжала на подвал. Теперь номера объектов считаются от числа листов —
     сначала листы, потом их потоки, потом шрифты. ⚠️При ОДНОМ листе номера выходят
     те же самые (3 лист, 4 поток, 5 и 6 шрифты, 7 сведения, 8 знак), поэтому
     документы на один лист собираются байт в байт как прежде. */
  function toPdf(ops, title) {
    const listy = Array.isArray(ops[0]) ? ops : [ops];
    const N = listy.length;
    const mark = listy.some((p) => p.some((op) => op && op.t === 'img')) ? brandMark() : null;
    const PAGE1 = 3;                  // первый объект-лист
    const CONT1 = PAGE1 + N;          // первый объект-поток
    const F1 = CONT1 + N; const F2 = F1 + 1; const INFO = F2 + 1;
    const MASK = mark ? INFO + 1 : 0;
    const last = mark ? MASK : INFO;
    const objs = [];
    objs[1] = '<< /Type /Catalog /Pages 2 0 R >>';
    objs[2] = `<< /Type /Pages /Kids [${listy.map((_, i) => `${PAGE1 + i} 0 R`).join(' ')}] /Count ${N} >>`;
    listy.forEach((p, i) => {
      const znak = mark && p.some((op) => op && op.t === 'img');
      objs[PAGE1 + i] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${f3(PAGE.w)} ${f3(PAGE.h)}] `
        + `/Resources << /Font << /F1 ${F1} 0 R /F2 ${F2} 0 R >>${znak ? ` /XObject << /Im0 ${MASK} 0 R >>` : ''} >> /Contents ${CONT1 + i} 0 R >>`;
      objs[CONT1 + i] = null;         // поток собирается ниже
    });
    /* ⭐03.11.2026 (этап iOS, v27). Ширины букв — в самом файле (/Widths), те же, по которым
       textWidth() раскладывает строку. Без них каждая программа брала ширины своей Helvetica:
       у Apple (iPhone, Mac) знак € уже стандартного, и в Proforma читалось «3.562,80 €nach» —
       следующий за € пробел почти исчезал. С /Widths буквы встают одинаково в любом просмотрщике. */
    const shiriny = (w) => `/FirstChar 32 /LastChar 255 /Widths [${Array.from({ length: 224 }, (_, i) => w[i] || 500).join(' ')}]`;
    objs[F1] = `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding ${shiriny(WIDTHS().reg)} >>`;
    objs[F2] = `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding ${shiriny(WIDTHS().bold)} >>`;
    objs[INFO] = `<< /Title (${escapePdf(title || 'EXDED')}) /Producer (EXDED CRM) >>`;

    const enc = new TextEncoder();
    const parts = [];
    let pos = 0;
    const push = (s) => { const b = typeof s === 'string' ? enc.encode(s) : s; parts.push(b); pos += b.length; return b.length; };
    const offsets = [];

    push('%PDF-1.4\n%âãÏÓ\n');
    for (let i = 1; i <= last; i += 1) {
      offsets[i] = pos;
      if (i >= CONT1 && i < CONT1 + N) {
        const body = enc.encode(render(listy[i - CONT1]));
        push(`${i} 0 obj\n<< /Length ${body.length} >>\nstream\n`);
        push(body);
        push('\nendstream\nendobj\n');
      } else if (mark && i === MASK) {
        const bin = maskBytes(mark.mask);
        push(`${i} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${mark.w} /Height ${mark.h} `
          + `/ImageMask true /Decode [0 1] /Filter /FlateDecode /Length ${bin.length} >>\nstream\n`);
        push(bin);
        push('\nendstream\nendobj\n');
      } else {
        push(`${i} 0 obj\n${objs[i]}\nendobj\n`);
      }
    }
    const xref = pos;
    let table = `xref\n0 ${last + 1}\n0000000000 65535 f \n`;
    for (let i = 1; i <= last; i += 1) table += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
    push(table);
    push(`trailer\n<< /Size ${last + 1} /Root 1 0 R /Info ${INFO} 0 R >>\nstartxref\n${xref}\n%%EOF\n`);

    let total = 0;
    for (const p of parts) total += p.length;
    const bytes = new Uint8Array(total);
    let at = 0;
    for (const p of parts) { bytes.set(p, at); at += p.length; }
    return bytes;
  }

  /* ===================================================================
     Разметка. Все числа сняты с образцов AG0007 и PF0007.
     y — базовая линия строки, отсчёт сверху листа.
     =================================================================== */
  const M = { left: 51, right: 544.3 };
  // Подвал прибит к низу листа: линия здесь, последняя строка реквизитов —
  // в 57,5 pt от нижнего края. Так он стоит на одном месте в любом документе.
  // Единственное исключение — когда текст дорос до этой отметки (Proforma
  // с большим числом позиций): тогда подвал сдвигается вниз, чтобы не налезть
  // на текст, а если и там не помещается — приложение говорит о переполнении.
  const FOOT_TOP = 717.15;
  const FOOT_H = 67.2;      // от линии до последней строки реквизитов
  const FOOT_GAP = 12;      // минимальный зазор между текстом и линией подвала
  const COL = {
    pos: 59.3, name: 85.9, qty: 391, nameW: 270,
    unit: 480.1, sum: 535.9,          // правый край цифр в колонках
    unitHead: 477.1, sumHead: 534.4,  // правый край подписей шапки
  };

  const BRAND_Y = 56.3;           // базовая линия слова EXDED
  const BRAND_SIZE = 24;          // кегль слова EXDED
  const CAP = 0.718;              // высота заглавной Helvetica-Bold в долях кегля

  /* ⭐Знак СЛЕВА, слово справа — как в шапке сайта и на значке приложения.
     До 19.09.2026 знак стоял справа от слова, это была ошибка.

     Пропорции не подобраны на глаз: сняты с живой шапки exded.com по ЧЕРНИЛАМ,
     а не по коробкам элементов (снимок в 4× и разбор по пикселям, 19.09.2026):
       высота знака = 1,312 × высоты заглавных букв
       зазор        = 0,594 × высоты заглавных
       центр знака ниже центра букв на 0,039 высоты заглавных

     ⚠️Знак НЕ стоит на базовой линии. На сайте он свисает ниже неё на 3,5 px
     и поднимается выше линии заглавных на 2,25 px — то есть выровнен по центру
     букв, а не по низу. Прежний код сажал его на базовую линию ростом ровно
     с заглавную: от этого знак казался мелким и приподнятым. */
  const MARK_H = 1.312;           // высота знака в долях высоты заглавных
  /* ⚠️Зазор задан ПО ЧЕРНИЛАМ, а текст ставится по началу строки, не по краю буквы.
     У «E» в Helvetica-Bold есть левый боковой вынос — на 0,101 высоты заглавных.
     Замерено на готовом PDF в 4000 px: при MARK_GAP 0,594 чернильный зазор выходил
     0,695 вместо 0,594. Поэтому здесь вынос уже вычтен. */
  const MARK_GAP = 0.493;         // 0,594 эталона − 0,101 бокового выноса «E»
  const MARK_DY = 0.048;          // насколько центр знака ниже центра букв

  /* Геометрия знака. Ink — доли картинки, занятые самим знаком: [x, y, ширина, высота].
     Картинка квадратная, поэтому рамку считаем от нужной высоты чернил. */
  function brandGeom() {
    const b = brandMark();
    if (!b) return null;
    const ink = Array.isArray(b.ink) ? b.ink : [0, 0, 1, 1];
    const cap = BRAND_SIZE * CAP;
    const inkH = cap * MARK_H;
    const box = inkH / (ink[3] || 1);
    return {
      ink, box,
      inkW: (ink[2] || 1) * box,
      gap: cap * MARK_GAP,
      top: (BRAND_Y - cap / 2 + cap * MARK_DY) - inkH / 2,   // от оптического центра букв
    };
  }

  function brandOp() {
    const g = brandGeom();
    if (!g) return null;
    return {
      t: 'img', color: C.head, w: g.box, h: g.box,
      x: M.left - g.ink[0] * g.box,
      y: g.top - g.ink[1] * g.box,
    };
  }

  // Слово уезжает вправо на ширину знака с зазором. Без знака остаётся у левого поля.
  function brandWordX() {
    const g = brandGeom();
    return g ? M.left + g.inkW + g.gap : M.left;
  }

  function headerOps(client) {
    const ops = [];
    ops.push({ t: 'text', x: brandWordX(), y: BRAND_Y, size: BRAND_SIZE, bold: true, color: C.ink, text: SELLER.brand, spacing: 1.05 });
    ops.push(brandOp());
    const right = [
      { y: 40.0, text: SELLER.name, bold: true, color: C.ink },
      { y: 52.0, text: `${SELLER.street} · ${SELLER.zip} ${SELLER.city}`, color: C.ink3 },
      { y: 64.0, text: SELLER.phone, color: C.ink3 },
      { y: 76.0, text: `${SELLER.email} · ${SELLER.site}`, color: C.ink3 },
    ];
    for (const r of right) ops.push({ t: 'text', x: M.right, y: r.y, size: 8, bold: r.bold, color: r.color, text: r.text, align: 'right' });
    ops.push({ t: 'line', x: M.left, y: 92, len: M.right - M.left, color: C.line, w: 1 });
    ops.push({ t: 'text', x: M.left, y: 107.1, size: 7.5, color: C.light, text: `${SELLER.name} · ${SELLER.street} · ${SELLER.zip} ${SELLER.city}` });

    ops.push({ t: 'text', x: M.left, y: 133.4, size: 8, color: C.light, text: 'KUNDE' });
    const lines = clientLines(client);
    ops.push({ t: 'text', x: M.left, y: 152.9, size: 11, bold: true, color: C.ink, text: lines[0] });
    lines.slice(1).forEach((line, i) => {
      ops.push({ t: 'text', x: M.left, y: 166.4 + i * 13.3, size: 9.5, color: C.ink2, text: line });
    });
    return { ops, extraLines: Math.max(0, lines.length - 3) };
  }

  function clientLines(c) {
    const out = [String(c.company || '').trim() || 'Kunde'];
    if (c.street) out.push(String(c.street));
    const cityLine = [c.zip, c.city].filter(Boolean).join(' ').trim();
    if (cityLine) out.push(cityLine);
    if (c.ustId) out.push('USt-IdNr. ' + String(c.ustId).replace(/^USt-IdNr\.\s*/i, ''));
    while (out.length < 3) out.push('');
    return out;
  }

  function metaOps(rows) {
    const ops = [];
    rows.forEach((r, i) => {
      const y = 135.2 + i * 16.3;
      ops.push({ t: 'text', x: 428, y, size: 9.5, color: C.light, text: r[0] });
      ops.push({ t: 'text', x: M.right, y, size: 9.5, bold: true, color: C.ink, text: r[1], align: 'right' });
    });
    return ops;
  }

  /* Таблица позиций. Останавливается, не доходя до подвала, и отдаёт остаток —
     его печатает следующий лист. Позиция целиком уходит на новый лист: половина
     строки на одном листе, половина на другом — так документы не делают.
     ⚠️`predel` не задан — старое поведение: печатаем всё подряд. */
  function tableOps(rows, top, predel, nachalo) {
    const ops = [];
    const nomer0 = nachalo || 0;
    ops.push({ t: 'rect', x: M.left, y: top, w: M.right - M.left, h: 20.8, fill: C.head });
    const hy = top + 14.1;
    ops.push({ t: 'text', x: COL.pos, y: hy, size: 7, bold: true, color: C.light, text: 'POS.' });
    ops.push({ t: 'text', x: COL.name, y: hy, size: 7, bold: true, color: C.white, text: 'BEZEICHNUNG' });
    ops.push({ t: 'text', x: COL.qty, y: hy, size: 7, bold: true, color: C.white, text: 'MENGE', align: 'center' });
    ops.push({ t: 'text', x: COL.unitHead, y: hy, size: 7, bold: true, color: C.white, text: 'EINZELPREIS', align: 'right' });
    ops.push({ t: 'text', x: COL.sumHead, y: hy, size: 7, bold: true, color: C.white, text: 'GESAMT', align: 'right' });

    let y = top + 20.8;
    let vlezlo = 0;
    for (let i = 0; i < rows.length; i += 1) {
      const row = rows[i];
      const notes = row.note ? wrap(row.note, 8, false, COL.nameW) : [];
      const names = wrap(row.name, 10, true, COL.nameW);
      const afterName = y + 15.2 + (names.length - 1) * 12.6;
      const priceBottom = row.was ? y + 15.2 + 11.4 : y + 15.2;
      const bottom = Math.max((notes.length ? afterName + 12.6 + (notes.length - 1) * 11 : afterName), priceBottom) + 10;
      const konec = Math.max(bottom, y + 24.2);
      // высоту строки считаем ДО того, как её рисовать: не влезла — весь остаток на новый лист
      if (predel && konec > predel && vlezlo > 0) break;
      ops.push({ t: 'text', x: COL.pos, y: y + 15.2, size: 9, color: C.ink, text: String(nomer0 + i + 1) });
      names.forEach((line, k) => ops.push({ t: 'text', x: COL.name, y: y + 15.2 + k * 12.6, size: 10, bold: true, color: C.ink, text: line }));
      notes.forEach((line, k) => ops.push({ t: 'text', x: COL.name, y: afterName + 12.6 + k * 11, size: 8, color: C.mute, text: line }));
      ops.push({ t: 'text', x: COL.qty, y: y + 15.2, size: 9, color: C.ink, text: String(row.qty), align: 'center' });
      // цена: обычно одна строка. Если по сделке договорились дешевле — каталожная
      // сверху мелким и зачёркнутая, договорная под ней
      if (row.was) {
        const was = moneyDE(row.was);
        const w = textWidth(was, 7.5, false);
        ops.push({ t: 'text', x: COL.unit, y: y + 15.2, size: 7.5, color: C.light, text: was, align: 'right' });
        ops.push({ t: 'line', x: COL.unit - w, y: y + 15.2 - 2.4, len: w, color: C.light, w: 0.5 });
        ops.push({ t: 'text', x: COL.unit, y: priceBottom, size: 9, color: C.ink, text: moneyDE(row.unit), align: 'right' });
      } else {
        ops.push({ t: 'text', x: COL.unit, y: y + 15.2, size: 9, color: C.ink, text: moneyDE(row.unit), align: 'right' });
      }
      // сумма стоит на одной строке с ценой, по которой она посчитана
      ops.push({ t: 'text', x: COL.sum, y: priceBottom, size: 9, color: C.ink, text: moneyDE(row.sum), align: 'right' });
      y = konec;
      ops.push({ t: 'line', x: M.left, y, len: M.right - M.left, color: C.hair, w: 0.38 });
      vlezlo += 1;
    }
    return { ops, y, rest: rows.slice(vlezlo) };
  }

  function totalsOps(t, top) {
    const ops = [];
    ops.push({ t: 'text', x: 299.1, y: top + 21.1, size: 9.5, color: C.ink3, text: 'Nettobetrag' });
    ops.push({ t: 'text', x: M.right, y: top + 21.1, size: 9.5, bold: true, color: C.ink, text: moneyDE(t.net), align: 'right' });
    ops.push({ t: 'text', x: 299.1, y: top + 41.9, size: 9.5, color: C.ink3, text: 'zzgl. 19 % USt.' });
    ops.push({ t: 'text', x: M.right, y: top + 41.9, size: 9.5, bold: true, color: C.ink, text: moneyDE(t.vat), align: 'right' });
    // «Gesamtbetrag» фирменным оранжевым — тем же, что полоса врезки ниже (решение владельца 18.09.2026)
    ops.push({ t: 'text', x: 299.1, y: top + 66.5, size: 13.5, bold: true, color: C.orange, text: 'Gesamtbetrag' });
    ops.push({ t: 'text', x: M.right, y: top + 66.5, size: 13.5, bold: true, color: C.ink, text: moneyDE(t.total), align: 'right' });
    return { ops, y: top + 66.5 };
  }

  // Блок на бумажном фоне: заголовок и абзац
  function paperBlock(top, title, paragraphs) {
    const ops = [];
    const inner = M.right - M.left - 24;
    const lines = [];
    for (const p of paragraphs) for (const l of wrap(p, 8.5, false, inner)) lines.push(l);
    const h = 17.7 + (title ? 17.9 : 0) + (lines.length - 1) * 12.3 + 12.1;
    ops.push({ t: 'rect', x: M.left, y: top, w: M.right - M.left, h, fill: C.paper });
    let y = top + 17.7;
    if (title) { ops.push({ t: 'text', x: M.left + 12, y, size: 9.5, bold: true, color: C.ink, text: title }); y += 17.9; }
    lines.forEach((line, i) => ops.push({ t: 'text', x: M.left + 12, y: y + i * 12.3, size: 8.5, color: C.ink3, text: line }));
    return { ops, y: top + h };
  }

  // Блок с оранжевой полосой слева
  function orangeBlock(top, strong, lines) {
    const ops = [];
    const h = 11.6 + lines.length * 14.1 + 4.9;
    ops.push({ t: 'rect', x: M.left, y: top, w: 3, h, fill: C.orange });
    ops.push({ t: 'text', x: M.left + 15.1, y: top + 11.6, size: 9.5, bold: true, color: C.ink, text: strong });
    lines.forEach((line, i) => ops.push({ t: 'text', x: M.left + 15.1, y: top + 25.7 + i * 14.1, size: 9.5, color: C.mute, text: line }));
    return { ops, y: top + h };
  }

  /* ⭐22.09.2026. Обращение и вступление стоят ПЕРЕД таблицей — как в обычном
     деловом письме: сначала «Sehr geehrte Damen und Herren», потом за чем письмо,
     и только после этого цифры. Раньше весь этот текст стоял в самом низу, после
     итога, и читался как приписка. Внизу осталась одна строка про вопросы.
     Шрифт, размер и цвет — те же, что были у нижнего абзаца. */
  function introOps(top, paragraphs, size) {
    const ops = [];
    const sz = size || 9;
    let y = top;
    paragraphs.forEach((p, i) => {
      if (i) y += 4.6;                       // пустая строка после обращения
      for (const line of wrap(p, sz, false, M.right - M.left)) {
        ops.push({ t: 'text', x: M.left, y, size: sz, color: C.ink2, text: line });
        y += 12.9;
      }
    });
    return { ops, y: y - 12.9 };
  }

  /* Шапка второго и следующих листов: коротко, о каком документе речь. */
  const CONT_TOP = 70;
  function prodolzhenieOps(zagolovok, no) {
    return [{ t: 'text', x: M.left, y: CONT_TOP, size: 10.5, color: C.ink3, text: `${zagolovok} ${no} · Fortsetzung` }];
  }
  /* Ниже PREDEL таблица не печатается: там начинается подвал, и он стоит на месте.
     ⚠️Хвосту (итоги, условия, подпись) позволено опуститься ниже — ровно настолько,
     насколько подвал может съехать вниз, не свалившись с листа. Так было и раньше,
     до листов: подвал сдвигался следом за текстом. Иначе документы, которые всегда
     помещались на один лист, вдруг стали бы двухстраничными. */
  const PREDEL = FOOT_TOP - FOOT_GAP;
  const PREDEL_HVOST = PAGE.h - 20 - FOOT_H - FOOT_GAP;
  const CONT_TABLE = CONT_TOP + 22;

  function closingOps(top, paragraphs, size) {
    const ops = [];
    const sz = size || 9;
    let y = top;
    for (const p of paragraphs) {
      for (const line of wrap(p, sz, false, M.right - M.left)) {
        ops.push({ t: 'text', x: M.left, y, size: sz, color: C.ink2, text: line });
        y += 12.9;
      }
    }
    return { ops, y: y - 12.9 };
  }

  function footerOps(top) {
    const ops = [];
    const cols = [
      { x: 51, w: 190.2, head: 'ANSCHRIFT', lines: [[SELLER.name, 1], [SELLER.street], [`${SELLER.zip} ${SELLER.city}`], [SELLER.phone], [SELLER.email]] },
      { x: 241.2, w: 183.4, head: 'BANKVERBINDUNG', lines: [[SELLER.bankName, 1], ['IBAN ' + SELLER.iban], ['BIC ' + SELLER.bic]] },
      { x: 424.6, w: 119.7, head: 'RECHTLICHES', lines: [[SELLER.ceo], [SELLER.register], [SELLER.ustId], [SELLER.taxNo]] },
    ];
    for (const c of cols) {
      ops.push({ t: 'line', x: c.x, y: top, len: c.w, color: C.rule, w: 0.5 });
      ops.push({ t: 'text', x: c.x, y: top + 6.7, size: 6.8, bold: true, color: C.light, text: c.head });
      c.lines.forEach((l, i) => ops.push({ t: 'text', x: c.x, y: top + 20.4 + i * 11.7, size: 7.8, bold: Boolean(l[1]), color: l[1] ? C.ink : C.ink3, text: l[0] }));
    }
    return ops;
  }

  /* ⭐22.09.2026. Сборка листов — одна на Angebot и на Proforma.
     Раньше лист был один и длинная таблица просто налезала на подвал: приложение
     отказывалось выдать документ с пятнадцатью позициями. Теперь:
     • таблица печатается, пока не упрётся в подвал, остаток уходит на новый лист;
     • хвост (итоги, условия, строка про вопросы) не разрывается: не поместился
       под таблицей — весь целиком едет на следующий лист;
     • подвал с реквизитами стоит на каждом листе, «Seite 1 von 2» — только когда
       листов больше одного, чтобы одностраничные документы не менялись. */
  function sobrat(pervyi, rows, tableTop, hvostOps, zagolovok, no, t, name, title) {
    const listy = [];
    let ops = pervyi;
    let ostatok = rows;
    let sdelano = 0;
    let top = tableTop;
    let tb = null;
    for (;;) {
      tb = tableOps(ostatok, top, PREDEL, sdelano);
      ops.push(...tb.ops);
      sdelano += ostatok.length - tb.rest.length;
      if (!tb.rest.length) break;
      listy.push(ops);
      ostatok = tb.rest;
      ops = prodolzhenieOps(zagolovok, no);
      top = CONT_TABLE;
    }
    let hvost = hvostOps(tb.y);
    // ⚠️tb.y > CONT_TABLE: если хвост не влезает даже на пустой лист, новый лист
    // заводить бесполезно — печатаем как есть, а build() отметит переполнение
    if (hvost.niz > PREDEL_HVOST && tb.y > CONT_TABLE) {
      // хвост не влез под таблицей — целиком на новый лист
      listy.push(ops);
      ops = prodolzhenieOps(zagolovok, no);
      hvost = hvostOps(CONT_TABLE);
    }
    ops.push(...hvost.ops);
    listy.push(ops);

    const contentY = lowestY(ops);
    const footTop = Math.max(FOOT_TOP, contentY + FOOT_GAP);
    listy.forEach((list, i) => {
      const niz = i === listy.length - 1 ? footTop : FOOT_TOP;
      if (listy.length > 1) {
        list.push({ t: 'text', x: M.right, y: niz - 8, size: 7, color: C.light, align: 'right', text: `Seite ${i + 1} von ${listy.length}` });
      }
      list.push(...footerOps(niz));
    });
    // ops — все указания документа подряд (так их читают проверки и разбор),
    // listy — те же указания, разложенные по листам: из них собирается PDF
    return { ops: listy.flat(), listy, stranic: listy.length, contentY, footTop, totals: t, name, title };
  }

  /* ---------- Angebot ---------- */
  function angebot(data) {
    const date = data.date ? new Date(data.date) : new Date();
    const until = data.validUntil ? new Date(data.validUntil) : addDays(date, 30);
    const t = totals(data.items || []);
    const head = headerOps(data.client || {});
    const ops = head.ops.concat(metaOps([
      ['Angebotsnr.', data.no],
      ['Kundennr.', String((data.client && data.client.customerNo) || '')],
      ['Datum', dateDE(date)],
      ['Gültig bis', dateDE(until)],
    ]));

    const titleY = 221.4 + head.extraLines * 5;
    ops.push({ t: 'text', x: M.left, y: titleY, size: 17, bold: true, color: C.ink, text: 'Angebot' });
    // Подстрочника может не быть вовсе (название сделки по-русски в документ не идёт) —
    // тогда таблица поднимается, пустой строки под заголовком не остаётся.
    let lastLine = titleY;
    if (data.subject) {
      lastLine = titleY + 20.3;
      ops.push({ t: 'text', x: M.left, y: lastLine, size: 10.5, color: C.ink3, text: data.subject });
    }

    // вступление перед таблицей: обращение и за чем письмо
    const intro = introOps(lastLine + 22.3, [
      `${data.salutation || 'Sehr geehrte Damen und Herren'},`,
      'vielen Dank für Ihre Anfrage. Gerne unterbreiten wir Ihnen folgendes Angebot. Alle Preise verstehen sich in Euro.',
    ]);
    ops.push(...intro.ops);

    // хвост документа: итоги, примечание, условия, строка про вопросы
    const hvostOps = (top) => {
      const out = [];
      const tot = totalsOps(t, top);
      out.push(...tot.ops);
      let y = tot.y + 11.9;
      if (data.note) {
        const b = paperBlock(y, data.noteTitle || 'Wichtiger technischer Hinweis', [data.note]);
        out.push(...b.ops);
        y = b.y + 3.1;
      }
      const ob = orangeBlock(y, 'Zahlbar sofort rein netto', [
        'Lieferung nach Zahlungseingang · Versand innerhalb Deutschlands',
        `Dieses Preisangebot ist gültig bis ${dateDE(until)}.`,
      ]);
      out.push(...ob.ops);
      const cl = closingOps(ob.y + 17.6, ['Für Rückfragen stehen wir Ihnen gerne zur Verfügung.']);
      out.push(...cl.ops);
      return { ops: out, niz: cl.y };
    };

    return sobrat(ops, t.rows, intro.y + 14.3, hvostOps, 'Angebot', data.no, t,
      `EXDED-Angebot-${data.no}.pdf`, `Angebot ${data.no}`);
  }

  /* ---------- Proforma-Rechnung ---------- */
  function proforma(data) {
    const date = data.date ? new Date(data.date) : new Date();
    const due = data.dueDate ? new Date(data.dueDate) : addDays(date, 7);
    const t = totals(data.items || []);
    const parts = planParts(data.plan, data.planCustom);
    const amounts = planAmounts(t.total, parts);
    const head = headerOps(data.client || {});
    const ops = head.ops.concat(metaOps([
      ['Proforma-Nr.', data.no],
      ['Kundennr.', String((data.client && data.client.customerNo) || '')],
      ['Datum', dateDE(date)],
      ['Zahlbar bis', dateDE(due)],
    ]));

    const titleY = 221.4 + head.extraLines * 5;
    ops.push({ t: 'text', x: M.left, y: titleY, size: 17, bold: true, color: C.ink, text: 'Proforma-Rechnung' });
    let lastLine = titleY;
    if (data.subject) {
      lastLine = titleY + 20.3;
      ops.push({ t: 'text', x: M.left, y: lastLine, size: 10.5, color: C.ink3, text: data.subject });
    }

    // вступление перед таблицей: обращение и за чем письмо
    const intro = introOps(lastLine + 22.3, [
      `${data.salutation || 'Sehr geehrte Damen und Herren'},`,
      'vielen Dank für Ihren Auftrag. Zur Abwicklung erhalten Sie diese Proforma-Rechnung. Alle Preise verstehen sich in Euro.',
    ], 8.6);
    ops.push(...intro.ops);

    /* Отдельного блока «Zahlungsplan» больше нет: он слово в слово повторял
       платёжный блок ниже (там и «Zahlung 1 von 2 · Anzahlung 50 %», и сумма,
       и строка про остаток) и съедал 72 pt — почти три позиции таблицы.
       Решение владельца от 18.09.2026. Платёжный блок поднялся на его место:
       под итогами он стоит с тем же зазором 7 pt, с каким всегда стоял под планом. */

    // хвост документа: итоги, Girocode, условия, строка про вопросы
    const hvostOps = (top) => {
      const out = [];
      const tot = totalsOps(t, top);
      out.push(...tot.ops);

      /* Girocode на первый платёж */
      const first = amounts[0];
      const purpose = `${data.no} ${amounts.length === 1 ? 'Zahlung' : 'Anzahlung'}`;
      const rows = qrMatrix(giroPayload(first.amount, purpose));
      const boxTop = tot.y + 7;
      const boxH = amounts.length === 1 ? 136 : 154;
      // Рамки вокруг платёжного блока нет (решение владельца 18.09.2026).
      // boxH по-прежнему задаёт высоту блока: от неё считается всё, что ниже.
      if (rows) out.push({ t: 'qr', x: 66.5, y: boxTop + 8.5, size: 82, rows });
      out.push({ t: 'text', x: 107.5, y: boxTop + 101.8, size: 6.6, color: C.light, text: 'Girocode', align: 'center' });
      out.push({ t: 'text', x: 107.5, y: boxTop + 110.1, size: 6.6, color: C.light, text: 'Banking-App scannen', align: 'center' });

      const lx = 165.5; const vx = 253.5;
      const headText = amounts.length === 1
        ? 'Zahlung · 100 %'
        : `Zahlung 1 von ${amounts.length} · Anzahlung ${first.percent} %`;
      out.push({ t: 'text', x: lx, y: boxTop + 15.4, size: 9.5, bold: true, color: C.ink2, text: headText });
      out.push({ t: 'text', x: lx, y: boxTop + 33, size: 8.6, color: C.grey, text: 'Betrag' });
      out.push({ t: 'text', x: vx, y: boxTop + 34.4, size: 12, bold: true, color: C.ink, text: moneyDE(first.amount) });
      const fields = [
        ['Empfänger', SELLER.name, 1],
        ['Bank', SELLER.bankName, 0],
        ['IBAN', SELLER.iban, 1],
        ['BIC', SELLER.bic, 0],
        ['Verwendungszweck', purpose, 1],
      ];
      fields.forEach((f, i) => {
        const y = boxTop + 52.5 + i * 14.4;
        out.push({ t: 'text', x: lx, y, size: 8.6, color: C.grey, text: f[0] });
        out.push({ t: 'text', x: vx, y, size: 8.6, bold: Boolean(f[2]), color: f[2] ? C.ink : C.ink2, text: f[1] });
      });
      if (amounts.length > 1) {
        const rest = amounts.slice(1).map((a) => `${moneyDE(a.amount)}`).join(' + ');
        const tailRuns = [
          { text: `Restzahlung ${rest} nach Versandbereitschaft, Verwendungszweck `, bold: false },
          { text: `${data.no} Restzahlung`, bold: true },
          { text: ' (gleiche Bankverbindung).', bold: false },
        ];
        wrapRuns(tailRuns, 8.2, M.right - lx - 12).forEach((line, i) => {
          out.push(...runLineOps(line, lx, boxTop + 129.5 + i * 12.3, 8.2, C.mute));
        });
      }

      /* Оранжевый блок и подпись */
      // ⚠️ При 100 % «Lieferung nach Zahlungseingang» стоит только здесь: раньше эта фраза
      // жила в блоке «Zahlungsplan», а его убрали. В схемах с двумя платежами смысл несёт
      // строка «… vor Versand» и текст под реквизитами, там повтор не нужен.
      const strong = amounts.length === 1
        ? 'Zahlung vollständig im Voraus: 100 % · Lieferung nach Zahlungseingang'
        : `Zahlung in ${amounts.length === 2 ? 'zwei' : 'mehreren'} Raten: ${first.percent} % Anzahlung, ${amounts.slice(1).map((a) => a.percent + ' %').join(' + ')} vor Versand`;
      const ob = orangeBlock(boxTop + boxH + 10.8, strong, [
        'Versand innerhalb Deutschlands · Neuware mit Herstellergarantie',
        'Diese Proforma-Rechnung ist keine Rechnung im Sinne des §14 UStG. Die Rechnung erhalten Sie mit der Lieferung.',
      ]);
      out.push(...ob.ops);

      const cl = closingOps(ob.y + 17.6, ['Für Rückfragen stehen wir Ihnen gerne zur Verfügung.'], 8.6);
      out.push(...cl.ops);
      return { ops: out, niz: cl.y };
    };

    const doc = sobrat(ops, t.rows, intro.y + 14.3, hvostOps, 'Proforma-Rechnung', data.no, t,
      `EXDED-Proforma-${data.no}.pdf`, `Proforma ${data.no}`);
    doc.plan = amounts;
    return doc;
  }


  // Лист один. Если содержимое доросло до подвала, приложение об этом скажет,
  // а не выдаст молча документ с наездом на реквизиты.
  const PAGE_H = 841.89;
  function lowestY(ops) {
    let low = 0;
    for (const o of ops) {
      const y = o.t === 'rect' ? o.y + (o.h || 0) : o.t === 'qr' ? o.y + (o.size || 0) : o.y;
      if (y > low) low = y;
    }
    return Math.round(low * 10) / 10;
  }

  function build(kind, data) {
    /* ⛔Без реквизитов документ не собираем: пустые «IBAN» и «Steuernummer»
       в Angebot клиенту уйти не должны. */
    if (!bankOk()) {
      const e = new Error(BANK_NET);
      e.code = 'net-rekvizitov';
      throw e;
    }

    badChars = new Set();
    let doc;
    try {
      doc = kind === 'proforma' ? proforma(data) : angebot(data);
      doc.bytes = toPdf(doc.listy, doc.title);
      doc.unsupported = Array.from(badChars);
    } finally {
      badChars = null;
    }
    doc.lowestY = lowestY(doc.listy[doc.listy.length - 1]);
    doc.pinned = doc.footTop === FOOT_TOP;         // подвал на своём месте
    doc.overflow = doc.footTop + FOOT_H > PAGE_H - 20;   // подвал уехал за край листа
    return doc;
  }

  return {
    SELLER, VAT, PLANS, PAGE_H, FOOT_TOP, FOOT_H, build, angebot, proforma, toPdf, lowestY, unsupported,
    setSellerBank, bankOk, BANK_NET,
    totals, netFromGross, moneyDE, dateDE, planParts, planAmounts, giroPayload, qrMatrix, textWidth, wrap,
  };
})();

;
/* EXDED CRM — файл календаря .ics (этап 2, 03.11.2026).
   Один и тот же файл работает в приложении (кнопка «В календарь» у звонка) и в Edge Function
   «calendar» (подписка на iPhone/iPad/Mac): сборка копирует его в supabase/functions/calendar/.
   ⚠️В событие попадает только «Anruf/Termin: компания», время и ссылка на карточку CRM.
   Телефонов, почт, имён контактов, товаров, договорённостей и сумм здесь нет и быть не должно. */
(function (root) {
  'use strict';
  const TZID = 'Europe/Berlin';
  const CRM_URL = 'https://exded1.github.io/exded-crm/';
  const DAY = 24 * 60 * 60 * 1000;

  const VTIMEZONE = [
    'BEGIN:VTIMEZONE',
    'TZID:Europe/Berlin',
    'X-LIC-LOCATION:Europe/Berlin',
    'BEGIN:DAYLIGHT',
    'TZOFFSETFROM:+0100',
    'TZOFFSETTO:+0200',
    'TZNAME:CEST',
    'DTSTART:19700329T020000',
    'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU',
    'END:DAYLIGHT',
    'BEGIN:STANDARD',
    'TZOFFSETFROM:+0200',
    'TZOFFSETTO:+0100',
    'TZNAME:CET',
    'DTSTART:19701025T030000',
    'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU',
    'END:STANDARD',
    'END:VTIMEZONE',
  ];

  const pad = (n) => String(n).padStart(2, '0');
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: TZID, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  });
  // Время по Берлину для DTSTART;TZID=Europe/Berlin — правильно и в дни перехода часов
  function berlinStamp(date) {
    const p = {};
    for (const part of fmt.formatToParts(date)) p[part.type] = part.value;
    return `${p.year}${p.month}${p.day}T${p.hour}${p.minute}${p.second}`;
  }
  const utcStamp = (date) => `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}${pad(date.getUTCSeconds())}Z`;

  // RFC 5545, 3.3.11: обратная косая, точка с запятой, запятая, перевод строки
  const escText = (s) => String(s == null ? '' : s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

  // RFC 5545, 3.1: строка не длиннее 75 байт, продолжение — с пробела; UTF-8 не рвём посреди знака
  function fold(line) {
    const enc = new TextEncoder();
    if (enc.encode(line).length <= 75) return line;
    const out = [];
    let cur = '';
    let len = 0;
    for (const ch of line) {
      const b = enc.encode(ch).length;
      const max = out.length ? 74 : 75;
      if (len + b > max) { out.push(cur); cur = ''; len = 0; }
      cur += ch; len += b;
    }
    out.push(cur);
    return out.join('\r\n ');
  }

  const cardUrl = (clientId, dealId) => `${CRM_URL}#k=${encodeURIComponent(clientId)}${dealId ? `&s=${encodeURIComponent(dealId)}` : ''}`;

  // Название клиента для календаря: только компания. Без компании — номер клиента, не имя контакта.
  function clientTitle(c) {
    const company = String((c && c.company) || '').replace(/\s+/g, ' ').trim();
    if (company) return company;
    const no = String((c && c.billing && c.billing.customer_no) || '').trim();
    return no ? `Kunde ${no}` : 'Kunde';
  }

  const summaryOf = (c, next) => `${next && next.kind === 'meeting' ? 'Termin' : 'Anruf'}: ${clientTitle(c)}`;
  const minutesOf = (next) => (next && next.kind === 'meeting' ? 60 : 15);

  // Какие события идут в календарь: запланированный звонок/встреча, не «Минус», не корзина
  function eventsOf(clients, { now = Date.now(), from = -30, to = 180 } = {}) {
    const out = [];
    const min = now + from * DAY;
    const max = now + to * DAY;
    for (const c of clients || []) {
      if (!c || !c.id || c.trashed_at) continue;
      for (const d of Array.isArray(c.deals) ? c.deals : []) {
        if (!d || !d.id || d.status === 'lost' || !d.next || !d.next.at) continue;
        const at = Date.parse(d.next.at);
        if (!Number.isFinite(at) || at < min || at > max) continue;
        out.push({ client: c, deal: d });
      }
    }
    out.sort((a, b) => Date.parse(a.deal.next.at) - Date.parse(b.deal.next.at));
    return out;
  }

  function vevent(c, d, stamp) {
    const start = new Date(d.next.at);
    const end = new Date(start.getTime() + minutesOf(d.next) * 60000);
    const title = summaryOf(c, d.next);
    const url = cardUrl(c.id, d.id);
    return [
      'BEGIN:VEVENT',
      // UID по клиенту и сделке: при переносе звонка календарь меняет событие, а не заводит второе
      `UID:${escText(`${c.id}-${d.id}@exded-crm`)}`,
      `DTSTAMP:${stamp}`,
      `DTSTART;TZID=${TZID}:${berlinStamp(start)}`,
      `DTEND;TZID=${TZID}:${berlinStamp(end)}`,
      `SUMMARY:${escText(title)}`,
      `DESCRIPTION:${escText(url)}`,
      `URL:${url}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escText(title)}`,
      'TRIGGER:-PT15M',
      'END:VALARM',
      'END:VEVENT',
    ];
  }

  function calendar(pairs, { name = 'EXDED CRM', now = Date.now() } = {}) {
    const stamp = utcStamp(new Date(now));
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//EXDED//CRM//DE',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      `X-WR-CALNAME:${escText(name)}`,
      `X-WR-TIMEZONE:${TZID}`,
      'REFRESH-INTERVAL;VALUE=DURATION:PT15M',
      'X-PUBLISHED-TTL:PT15M',
      ...VTIMEZONE,
    ];
    for (const { client, deal } of pairs) lines.push(...vevent(client, deal, stamp));
    lines.push('END:VCALENDAR');
    return lines.map(fold).join('\r\n') + '\r\n';
  }

  // Подписка: все события команды
  const feed = (clients, opts = {}) => calendar(eventsOf(clients, opts), opts);
  // Одно событие (кнопка «В календарь» в карточке)
  const single = (client, deal, opts = {}) => calendar([{ client, deal }], { name: 'EXDED CRM', ...opts });

  root.ExdedIcs = { feed, single, eventsOf, summaryOf, clientTitle, cardUrl, berlinStamp, escText, fold, CRM_URL, TZID };
})(typeof globalThis !== 'undefined' ? globalThis : window);

;
/* Хранилище Supabase (версия для GitHub Pages). Таблица crm_docs: id, kind, data jsonb. */
window.CrmSupabaseStore = (() => {
  const PAGE = 1000;

  function create(config) {
    if (!window.supabase || !config.supabaseUrl || !config.supabaseKey) return null;
    const sb = window.supabase.createClient(config.supabaseUrl, config.supabaseKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
    });
    const map = new Map();
    let channel = null;
    let hooks = null;
    let mergeOff = false;      // в базе ещё нет crm_merge — работаем как раньше
    let v3Off = false;         // в базе ещё нет crm_merge_v3 — сделки и история уходят списками целиком

    const emit = () => hooks && hooks.onData(Array.from(map.values()));

    /* ⭐05.11.2026. Порядок версий считаем по часам БАЗЫ: колонка updated_at строки и ответ crm_merge.
       updated_at внутри документа ставит устройство по своим часам, он может идти назад.
       rowAt: id -> время строки, которую мы знаем (мс). loads: документы, изменившиеся, пока идёт loadAll:
       её снимок мог быть сделан раньше, такой документ из снимка не берём. */
    const rowAt = new Map();
    const loads = new Set();
    const msOf = (t) => { const n = Date.parse(t); return Number.isFinite(n) ? n : 0; };
    const touch = (id) => loads.forEach((s) => s.add(id));

    async function loadAll() {
      const fresh = new Map();
      const at = new Map();
      const touched = new Set();
      loads.add(touched);
      try {
        for (let from = 0; ; from += PAGE) {
          const { data, error } = await sb.from('crm_docs').select('id,data,updated_at').eq('kind', 'client').range(from, from + PAGE - 1);
          if (error) throw new Error(error.message);
          for (const row of data) { fresh.set(row.id, { ...row.data, id: row.id }); at.set(row.id, msOf(row.updated_at)); }
          if (data.length < PAGE) break;
        }
      } finally { loads.delete(touched); }
      for (const id of touched) {
        if (map.has(id)) { fresh.set(id, map.get(id)); at.set(id, rowAt.get(id) || 0); }
        else { fresh.delete(id); at.delete(id); }
      }
      map.clear(); rowAt.clear();
      for (const [k, v] of fresh) map.set(k, v);
      for (const [k, v] of at) rowAt.set(k, v);
      emit();
    }

    function subscribe() {
      if (channel) sb.removeChannel(channel);
      channel = sb.channel('exded-crm-docs')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'crm_docs' }, (p) => {
          if (p.eventType === 'DELETE') {
            if (p.old && p.old.id) { map.delete(p.old.id); rowAt.delete(p.old.id); touch(p.old.id); }
          } else if (p.new && p.new.kind === 'client') {
            map.set(p.new.id, { ...p.new.data, id: p.new.id });
            rowAt.set(p.new.id, msOf(p.new.updated_at));
            touch(p.new.id);
          }
          emit();
        })
        .subscribe((status) => {
          if (!hooks) return;
          if (status === 'SUBSCRIBED') hooks.onStatus('live');
          else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') hooks.onStatus('error', 'Нет живой связи, обновите страницу');
        });
    }

    return {
      kind: 'supabase',
      user: null,
      async session() {
        const { data } = await sb.auth.getSession();
        return data.session ? data.session.user : null;
      },
      async login(email, password) {
        const { data, error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw new Error(error.message === 'Invalid login credentials' ? 'Неверный email или пароль' : error.message);
        return data.user;
      },
      /* ⭐03.11.2026 (этап 2). По умолчанию — выход только на ЭТОМ устройстве (scope 'local').
         Раньше signOut() без параметров выходил везде ('global'): нажали на iPad — iPhone и Mac
         тоже просили пароль. 'global' остался отдельной кнопкой в настройках. */
      async logout(scope = 'local') {
        if (channel) sb.removeChannel(channel);
        channel = null;
        await sb.auth.signOut({ scope: scope === 'global' ? 'global' : 'local' });
      },
      /* ⭐Вход, сохранённый на ЭТОМ устройстве. Библиотека Supabase кладёт его
         в localStorage под именем sb-<проект>-auth-token. Имя со временем может поменяться,
         поэтому ищем по образцу, а не по точной строке. Наружу ничего не отдаётся:
         ответ нужен только чтобы отличить «входа нет» от «вход есть, но сейчас не открылся». */
      storedSession() {
        try {
          for (let i = 0; i < localStorage.length; i += 1) {
            const k = localStorage.key(i);
            if (!k || !/^sb-.+-auth-token$/.test(k)) continue;
            const v = JSON.parse(localStorage.getItem(k) || 'null');
            const s = v && (v.refresh_token ? v : (v.currentSession || v.session));
            if (s && s.refresh_token) return s;
          }
        } catch {}
        return null;
      },
      /* ⭐Одна попытка вернуть вход без пароля.
         Ключ доступа живёт час, ключ продления — месяцами. При запуске с экрана
         «Домой» первый почти всегда просрочен, и приложение идёт за новым.
         ⚠️Почему не sb.auth.getSession(): после одной неудачи библиотека запоминает отказ
         на 60 секунд (lastRefreshFailure в vendor/supabase.js) и повторные вызовы в это окно
         в сеть вообще не идут — повтор был бы бесполезен. Поэтому обмен делаем сами,
         а готовый ответ отдаём библиотеке через setSession — она сохранит его как обычно.
         ⚠️Адрес и ключ — те же, что у библиотеки; никаких новых прав это не даёт.
         Возврат: retry=true — виновата связь, вход трогать нельзя;
                  retry=false и user=null — сервер сказал, что этот вход больше не годится. */
      async resume() {
        const st = this.storedSession();
        if (!st) return { user: null, retry: false };
        let r = null;
        try {
          r = await fetch(config.supabaseUrl + '/auth/v1/token?grant_type=refresh_token', {
            method: 'POST',
            headers: { apikey: config.supabaseKey, 'Content-Type': 'application/json' },
            body: JSON.stringify({ refresh_token: st.refresh_token }),
          });
        } catch { return { user: null, retry: true }; }
        if (r.status === 429 || r.status >= 500) return { user: null, retry: true };
        let j = null;
        try { j = await r.json(); } catch {}
        if (!r.ok || !j || !j.access_token || !j.refresh_token) return { user: null, retry: false };
        let out = null;
        try { out = await sb.auth.setSession({ access_token: j.access_token, refresh_token: j.refresh_token }); } catch { return { user: null, retry: true }; }
        if (out && out.error) return { user: null, retry: true };
        const u = (out && out.data && out.data.session && out.data.session.user) || j.user || null;
        return { user: u, retry: !u };
      },
      async allowed() {
        const { data, error } = await sb.rpc('is_team');
        if (error) throw new Error(error.message);
        return Boolean(data);
      },
      async start(h) {
        hooks = h;
        await loadAll();
        subscribe();
      },
      async refresh() { try { await loadAll(); } catch {} },
      // то же самое, но с честной ошибкой: по кнопке «Обновить» надо знать, вышло или нет
      async pull() { await loadAll(); },
      // приложение пропускало документы, пока шло сохранение; теперь просит их ещё раз
      again() { emit(); },
      // ⚠️ Шлём ТОЛЬКО изменённые поля, склеивает их сама база (crm_merge).
      // Раньше здесь уходил весь документ, и правка одного затирала правку другого,
      // сделанную в это же время в другом поле того же клиента.
      // keys не передали (новый клиент) — пишем целиком.
      /* ⭐03.11.2026 (этап iOS). extra = { deals?, log? } — разница вместо списков:
         deals: { id сделки: { f: поля } | { f, d: сделка целиком (только новая) } | { del: true } },
         log:   { add: [записи], del: [id], upd: [записи] }.
         crm_merge_v3 (14_sliyanie-sdelok-istoriya.sql) применяет её к свежей версии в самой базе,
         поэтому одновременная работа на двух устройствах и заявка с сайта не затирают друг друга.
         Функции ещё нет — списки уходят целиком, как раньше (crm_merge). */
      async save(doc, keys, extra = null) {
        const body = { ...doc };
        delete body.id;
        const list = Array.isArray(keys) ? keys.filter((k) => k !== 'id') : null;

        if (!list || !list.length || mergeOff) {
          const { error } = await sb.from('crm_docs').upsert({ id: doc.id, kind: 'client', data: body, updated_at: new Date().toISOString() });
          if (error) throw new Error(error.message);
          map.set(doc.id, { ...body, id: doc.id });
          touch(doc.id);
          return;
        }

        const patch = { updated_at: body.updated_at };
        const dDiff = Boolean(extra && extra.deals && list.includes('deals') && !v3Off);
        const lDiff = Boolean(extra && extra.log && list.includes('log') && !v3Off);
        for (const k of list) if (!(dDiff && k === 'deals') && !(lDiff && k === 'log')) patch[k] = body[k] === undefined ? null : body[k];
        if (dDiff || lDiff) {
          const { data: ts3, error: e3 } = await sb.rpc('crm_merge_v3', { p_id: doc.id, p_patch: patch, p_deals: dDiff ? extra.deals : null, p_log: lDiff ? extra.log : null });
          if (!e3) {
            // строка из живой синхронизации уже новее или это наша же: в ней и чужие правки, её не трогаем
            if ((rowAt.get(doc.id) || 0) < msOf(ts3)) {
              const cur = map.get(doc.id) || {};
              map.set(doc.id, { ...cur, ...patch, deals: body.deals, log: body.log, id: doc.id });
              rowAt.set(doc.id, msOf(ts3));
              touch(doc.id);
            }
            return;
          }
          if (!/crm_merge_v3/.test(e3.message || '')) throw new Error(e3.message);
          v3Off = true;
          console.warn('[EXDED CRM] Слияние сделок и истории выключено: запустите 14_sliyanie-sdelok-istoriya.sql в Supabase');
          return this.save(doc, keys);
        }
        const { data: ts, error } = await sb.rpc('crm_merge', { p_id: doc.id, p_patch: patch });
        if (error) {
          // функции ещё нет — работаем по-старому, но говорим об этом в консоль
          if (/crm_merge/.test(error.message || '')) {
            mergeOff = true;
            console.warn('[EXDED CRM] Слияние правок выключено: запустите 5_sliyanie-pravok.sql в Supabase');
            return this.save(doc, keys);
          }
          throw new Error(error.message);
        }
        if ((rowAt.get(doc.id) || 0) < msOf(ts)) {
          map.set(doc.id, { ...(map.get(doc.id) || {}), ...patch, id: doc.id });
          rowAt.set(doc.id, msOf(ts));
          touch(doc.id);
        }
      },
      async remove(id) {
        const { error } = await sb.from('crm_docs').delete().eq('id', id);
        if (error) throw new Error(error.message);
        map.delete(id);
      },
      async lock() { return true; },
      /* ⭐03.11.2026 (этап 2). Удалить навсегда из корзины: ПИН проверяет база, вместе с клиентом
         уходят его строки истории (crm_purge_client, 8_istoriya-pri-udalenii.sql). -1 — ПИН неверный. */
      async purgeClient(id, pin) {
        const { data, error } = await sb.rpc('crm_purge_client', { p_id: id, p_pass: String(pin || '') });
        if (error) throw new Error(error.message.includes('crm_purge_client')
          ? 'В базе нет корзины. Запустите файлы 8_istoriya-pri-udalenii.sql и 9_korzina.sql.'
          : error.message);
        const n = Number(data);
        if (n !== -1) map.delete(id);
        return n;
      },
      // ⭐03.11.2026 (этап 2). Номер клиента выдаёт счётчик в базе: номера не повторяются
      async nextCustomerNo() {
        const { data, error } = await sb.rpc('next_customer_no');
        if (error) throw new Error(error.message);
        const n = Number(data);
        if (!Number.isFinite(n) || n < 1) throw new Error('База не выдала номер клиента');
        return n;
      },
      /* ⭐03.11.2026 (этап 2). Календарь-подписка: личная ссылка. Токен приходит из базы один раз
         и сразу превращается в адрес webcal://; в браузере он нигде не сохраняется. */
      async calStatus() {
        const { data, error } = await sb.rpc('crm_cal_status');
        if (error) throw new Error(error.message.includes('crm_cal_status') ? 'В базе нет календаря. Запустите файл 12_kalendar.sql.' : error.message);
        return data || { active: false };
      },
      async calCreate() {
        const { data, error } = await sb.rpc('crm_cal_create');
        if (error) throw new Error(error.message);
        const tok = String(data || '');
        if (!/^[0-9a-f]{64}$/.test(tok)) throw new Error('База не выдала ссылку');
        return config.supabaseUrl.replace(/^https?:\/\//, 'webcal://') + '/functions/v1/calendar/' + tok + '.ics';
      },
      async calRevoke() {
        const { data, error } = await sb.rpc('crm_cal_revoke');
        if (error) throw new Error(error.message);
        return Number(data) || 0;
      },
      // История изменений: отдельная таблица crm_log. Пишем не дожидаясь ответа,
      // читаем последние записи. Править и удалять записи нельзя — это запрещено в базе.
      async logWrite(rows) {
        if (!rows || !rows.length) return;
        const { error } = await sb.from('crm_log').insert(rows);
        if (error) throw new Error(error.message);
      },
      // Пароль на удаление сделки с документами: хранится и проверяется в базе,
      // наружу уходит только «да»/«нет». Хэш браузеру не отдаётся.
      async dealPwdIsSet() {
        const { data, error } = await sb.rpc('deal_pwd_is_set');
        if (error) throw new Error(error.message.includes('deal_pwd_is_set')
          ? 'В базе нет пароля удаления. Запустите файл 4_parol-udaleniya-sdelok.sql.'
          : error.message);
        return Boolean(data);
      },
      async dealPwdCheck(pass) {
        const { data, error } = await sb.rpc('deal_pwd_check', { p_pass: String(pass || '') });
        if (error) throw new Error(error.message);
        return Boolean(data);
      },
      async dealPwdSet(oldPass, newPass) {
        const { data, error } = await sb.rpc('deal_pwd_set', { p_old: String(oldPass || ''), p_new: String(newPass || '') });
        if (error) throw new Error(error.message);
        return Boolean(data);
      },
      async logRead({ limit = 300 } = {}) {
        const { data, error } = await sb.from('crm_log')
          .select('id,at,actor,client_id,client_name,kind,text')
          .order('at', { ascending: false })
          .limit(limit);
        if (error) throw new Error(error.message.includes('crm_log')
          ? 'В базе нет таблицы истории. Запустите файл 3_istoriya-izmeneniy.sql.'
          : error.message);
        return data || [];
      },
      /* ⭐22.09.2026. Реквизиты для документов (банк, IBAN, BIC, Steuernummer)
         лежат в базе за входом, а не в коде: репозиторий на GitHub открытый.
         Таблица crm_settings закрыта наглухо, наружу их отдаёт только функция
         seller_bank(), и та проверяет is_team(). Без входа — 401. */
      async sellerBank() {
        const { data, error } = await sb.rpc('seller_bank');
        if (error) throw new Error(error.message.includes('seller_bank')
          ? 'В базе нет реквизитов для документов. Запустите файл 6_rekvizity-dokumentov.sql.'
          : error.message);
        return data || null;
      },
      // Номер документа выдаёт база: с двух устройств одинаковый номер выйти не может
      async nextDocNo(kind) {
        const { data, error } = await sb.rpc('next_doc_no', { p_kind: kind });
        if (error) throw new Error(error.message.includes('next_doc_no')
          ? 'В базе нет счётчика номеров. Запустите файл 2_zapustit-v-supabase.sql ещё раз.'
          : error.message);
        const n = Number(data);
        if (!Number.isFinite(n) || n < 1) throw new Error('База не выдала номер документа');
        return n;
      },
      async download(filename, data) {
        const url = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
        const a = document.createElement('a');
        a.href = url; a.download = filename;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 10000);
      },
    };
  }

  return { create };
})();

;
'use strict';

(() => {
  /* ===================================================================
     Константы
     =================================================================== */
  const TZ = 'Europe/Berlin';
  const STATUSES = [
    { key: 'work', title: 'В работе' },
    { key: 'wait', title: 'Ждём' },
    { key: 'client', title: 'Клиенты' },
    { key: 'lost', title: 'Минус' },
  ];
  const STATUS_KEYS = STATUSES.map((s) => s.key);
  const TITLE = Object.fromEntries(STATUSES.map((s) => [s.key, s.title]));
  const CLOSED = ['client', 'lost'];
  const LOST_REASONS = ['Дорого', 'Купили у другого', 'Нет бюджета', 'Не отвечает', 'Передумали', 'Нет в наличии', 'Долгий срок поставки'];
  /* Мессенджеры у номера. Узнать, есть ли у номера WhatsApp или Telegram,
     приложение не может: официального способа нет, а сторонние службы работают
     в обход правил, и им пришлось бы отдать телефоны клиентов. Поэтому значок
     показываем по типу номера, а пометка, поставленная руками, всегда главнее.
     Три состояния: '' — не знаю, 'da' — есть, 'net' — нет. */
  const MESS = [
    { key: 'wa', label: 'WhatsApp' },
    { key: 'tg', label: 'Telegram' },
  ];
  const MESS_OTVETY = [
    { val: 'da', label: 'есть' },
    { val: 'net', label: 'нет' },
    { val: '', label: 'не знаю' },
  ];
  const MESS_SLOVO = { da: 'есть', net: 'нет', '': 'не знаю' };
  const PUSTAYA_MESS = Object.freeze({ wa: '', tg: '', sprosili_wa: false, sprosili_tg: false });
  const LINKS = [
    { key: 'website', label: 'Сайт', placeholder: 'example.de' },
    { key: 'instagram', label: 'Instagram', placeholder: 'instagram.com/…' },
    { key: 'linkedin', label: 'LinkedIn', placeholder: 'linkedin.com/company/…' },
    { key: 'facebook', label: 'Facebook', placeholder: 'facebook.com/…' },
  ];
  const BILLING = [
    { key: 'company_legal', label: 'Юридическое название', wide: true, placeholder: 'Muster GmbH' },
    { key: 'street', label: 'Улица и дом', wide: true, placeholder: 'Musterstraße 1' },
    { key: 'zip', label: 'Индекс', placeholder: '01067' },
    { key: 'city', label: 'Город', placeholder: 'Dresden' },
    { key: 'ust_id', label: 'USt-IdNr.', placeholder: 'DE123456789' },
    { key: 'tax_no', label: 'Steuernummer', placeholder: '201/123/12345' },
    { key: 'customer_no', label: 'Номер клиента', placeholder: '10001' },
  ];
  // поля первой схемы: лежали прямо на клиенте, теперь живут в сделке
  const LEGACY_DEAL_KEYS = ['product', 'invoice_no', 'amount', 'agreed', 'status', 'status_at', 'next', 'lost_reason', 'lost_at', 'returned_at'];
  const DAY_START = 8 * 60;
  const DAY_END = 20 * 60;
  const RETURN_MONTHS = 3;
  const CUSTOMER_NO_START = 10001;
  const CFG_KEY = 'exded-crm-config';
  const CAT_KEY = 'exded-crm-catalog';
  const CAT_TTL = 24 * 60 * 60 * 1000;         // держим каталог сутки, обновляем в фоне
  const CAT_URL = 'https://exded.com/wp-json/wc/store/v1/products';
  const TAB_KEY = 'exded-crm-tab';
  const THEME_KEY = 'exded-crm-theme';
  const MQ_DARK = window.matchMedia('(prefers-color-scheme: dark)');
  // цвет полосы статуса на айфоне: совпадает с фоном приложения
  const THEME_COLOR = { dark: '#191918', light: '#f3f2ee' };
  const MQ_PHONE = window.matchMedia('(max-width: 699px)');
  const MQ_TABLET = window.matchMedia('(min-width: 700px) and (max-width: 1023px)');

  const ICON = {
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.3l2.63 5.33 5.88.85-4.25 4.15 1 5.86L12 16.72l-5.26 2.77 1-5.86-4.25-4.15 5.88-.85z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h3.5l1.8 4.4-2.2 1.5a11 11 0 0 0 6 6l1.5-2.2L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z"/></svg>',
    meet: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5c.6-3 2.8-4.8 5.5-4.8s4.9 1.8 5.5 4.8M16 5.2a3 3 0 0 1 0 5.7M17.6 14.9c1.6.6 2.6 2.2 2.9 4.6"/></svg>',
    cal: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    unlist: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.5h11M4 12h8M4 17.5h6"/><circle cx="17.5" cy="16.5" r="4"/><path d="M15.7 16.5h3.6"/></svg>',
    trash: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1.3-4A8 8 0 1 1 8.2 19z"/><path d="M9 9.5c.3 2.3 2.2 4.2 4.5 4.6l1.2-1.2 1.8.8c-.2 1.3-1.2 2-2.5 1.9A6.3 6.3 0 0 1 8.2 10c-.1-1.3.6-2.3 1.9-2.5l.8 1.8z"/></svg>',
    tg: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.4 3.6 11.1a.6.6 0 0 0 0 1.1l4.4 1.5 1.6 4.8a.6.6 0 0 0 1 .2l2.2-2.2 4 2.9a.6.6 0 0 0 .9-.3l3.5-13.9a.6.6 0 0 0-.4-.8z"/><path d="m8 13.7 11.4-8.6-7.6 8.7-.2 3.9"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6"/></svg>',
    link: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13.5a3.5 3.5 0 0 0 5 0l3-3a3.5 3.5 0 1 0-5-5l-1.2 1.2"/><path d="M14 10.5a3.5 3.5 0 0 0-5 0l-3 3a3.5 3.5 0 1 0 5 5l1.2-1.2"/></svg>',
    plus: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    // ⭐значок «дополнено из внешнего источника» и «есть подсказка»
    dop: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5"/><path d="M12 7.6v.9"/></svg>',
    podskazka: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5a5.5 5.5 0 0 0-3 10.1V17h6v-3.4a5.5 5.5 0 0 0-3-10.1z"/><path d="M10 20h4"/></svg>',
  };

  /* ===================================================================
     Утилиты
     =================================================================== */
  /* ---------- Оформление: тёмное, светлое или как в системе ---------- */
  function readTheme() {
    try {
      const v = localStorage.getItem(THEME_KEY);
      return v === 'dark' || v === 'light' ? v : 'auto';
    } catch { return 'auto'; }
  }
  // Переключение мгновенное: меняется только атрибут на <html>, страница не перезагружается
  function applyTheme(mode) {
    const want = mode === 'dark' || mode === 'light' ? mode : 'auto';
    const real = want === 'auto' ? (MQ_DARK.matches ? 'dark' : 'light') : want;
    const root = document.documentElement;
    if (want === 'auto') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', want);
    /* ⭐03.11.2026 (этап iOS, v27). Полоса статуса — цвета фона страницы. В <head> два тега:
       для светлой и тёмной системы (верно ещё до запуска приложения). Выбрана тема вручную —
       оба тега получают её цвет; «Как в системе» — каждый снова своего. */
    let metas = Array.from(document.querySelectorAll('meta[name="theme-color"]'));
    if (!metas.length && document.head) {
      const meta = document.createElement('meta');
      meta.setAttribute('name', 'theme-color');
      document.head.appendChild(meta);
      metas = [meta];
    }
    for (const meta of metas) {
      const media = meta.getAttribute('media') || '';
      const own = /dark/.test(media) ? THEME_COLOR.dark : /light/.test(media) ? THEME_COLOR.light : THEME_COLOR[real];
      meta.setAttribute('content', want === 'auto' ? own : THEME_COLOR[real]);
    }
    return real;
  }
  let themeTimer = null;
  function setTheme(mode) {
    try {
      if (mode === 'auto') localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, mode);
    } catch {}
    // мягкий переход цветов: включаем на четверть секунды и сразу снимаем
    const root = document.documentElement;
    if (!MQ_CALM.matches) root.classList.add('is-theming');
    clearTimeout(themeTimer);
    themeTimer = setTimeout(() => root.classList.remove('is-theming'), 260);
    applyTheme(mode);
    document.querySelectorAll('#theme-seg button').forEach((b) => b.classList.toggle('on', b.dataset.theme === mode));
  }
  applyTheme(readTheme());
  MQ_DARK.addEventListener('change', () => { if (readTheme() === 'auto') applyTheme('auto'); });

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const pad = (n) => String(n).padStart(2, '0');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const nowIso = () => new Date().toISOString();
  const uid = () => (crypto.randomUUID ? crypto.randomUUID()
    : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (ch) => {
      const r = crypto.getRandomValues(new Uint8Array(1))[0] % 16;
      return (ch === 'x' ? r : (r & 0x3) | 0x8).toString(16);
    }));
  const digits = (s) => String(s || '').replace(/\D/g, '');
  const str = (v) => (v === undefined || v === null ? '' : String(v));

  const tzFmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  });
  /* ⭐03.11.2026 (этап iOS). formatToParts — самое дорогое место перерисовки доски: его звали
     для каждой карточки на каждую букву поиска (профиль стенда 300 клиентов / 1000 сделок).
     Результат зависит только от минуты — запоминаем по минуте. */
  const tzMemo = new Map();
  function tzParts(date) {
    const t = +date;
    const key = Number.isFinite(t) ? Math.floor(t / 60000) : NaN;
    const hit = tzMemo.get(key);
    if (hit) return { ...hit };
    const p = {};
    for (const part of tzFmt.formatToParts(date)) p[part.type] = part.value;
    const out = { y: +p.year, m: +p.month, d: +p.day, h: +p.hour, mi: +p.minute };
    if (Number.isFinite(key)) {
      if (tzMemo.size > 20000) tzMemo.clear();
      tzMemo.set(key, out);
    }
    return { ...out };
  }
  // Время по Германии -> Date, правильно при любом поясе устройства и переходе часов
  function berlinDate(y, m, d, h = 0, mi = 0) {
    const target = Date.UTC(y, m - 1, d, h, mi);
    let ts = target;
    for (let i = 0; i < 3; i++) {
      const p = tzParts(new Date(ts));
      const diff = target - Date.UTC(p.y, p.m - 1, p.d, p.h, p.mi);
      if (diff === 0) break;
      ts += diff;
    }
    return new Date(ts);
  }
  const dayKey = (date) => { const p = tzParts(date); return `${p.y}-${pad(p.m)}-${pad(p.d)}`; };
  const timeStr = (date) => { const p = tzParts(date); return `${pad(p.h)}:${pad(p.mi)}`; };
  const minutesOfDay = (date) => { const p = tzParts(date); return p.h * 60 + p.mi; };
  function addDaysKey(key, n) {
    const [y, m, d] = key.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + n));
    return `${dt.getUTCFullYear()}-${pad(dt.getUTCMonth() + 1)}-${pad(dt.getUTCDate())}`;
  }
  const dateFromKeyTime = (key, time) => {
    const [y, m, d] = key.split('-').map(Number);
    const [hh, mm] = time.split(':').map(Number);
    return berlinDate(y, m, d, hh, mm);
  };
  const shortDateFmt = new Intl.DateTimeFormat('ru-RU', { timeZone: TZ, day: 'numeric', month: 'short' });
  const longDateFmt = new Intl.DateTimeFormat('ru-RU', { timeZone: TZ, day: 'numeric', month: 'long', year: 'numeric' });
  const shortDate = (d) => shortDateFmt.format(d).replace('.', '');
  function fmtDateTime(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    const today = dayKey(new Date());
    const k = dayKey(d);
    if (k === today) return `сегодня ${timeStr(d)}`;
    if (k === addDaysKey(today, -1)) return `вчера ${timeStr(d)}`;
    const sameYear = tzParts(d).y === tzParts(new Date()).y;
    return `${sameYear ? shortDate(d) : longDateFmt.format(d)} ${timeStr(d)}`;
  }
  const fmtLongDate = (iso) => (iso ? longDateFmt.format(new Date(iso)) : '');

  const moneyFmt = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const moneyFmt2 = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmtMoney = (n) => (Number.isFinite(n) ? (Number.isInteger(n) ? moneyFmt : moneyFmt2).format(n) : '');
  function parseAmount(str_) {
    let s = String(str_ || '').replace(/[\s  €]/g, '').replace(/eur/i, '');
    if (!s) return null;
    if (s.includes('.') && s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
    else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
    else s = s.replace(',', '.');
    const n = Number(s);
    return Number.isFinite(n) ? Math.round(n * 100) / 100 : null;
  }
  const amountInput = (n) => (Number.isFinite(n) ? (Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.', ',')) : '');
  function parseQty(v) {
    const n = Number(String(v ?? '').replace(',', '.').replace(/[^\d.]/g, ''));
    if (!Number.isFinite(n) || n <= 0) return 1;
    return Math.round(n * 100) / 100;
  }
  const qtyInput = (n) => (Number.isFinite(n) ? String(n).replace('.', ',') : '1');
  function plural(n, one, few, many) {
    const m10 = n % 10;
    const m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  }
  function daysSince(iso) {
    if (!iso) return '';
    const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
    if (days <= 0) return 'с сегодняшнего дня';
    return `${days} ${plural(days, 'день', 'дня', 'дней')}`;
  }
  function addMonths(iso, n) {
    const d = new Date(iso);
    d.setMonth(d.getMonth() + n);
    return d;
  }
  const telHref = (p) => String(p || '').replace(/[^\d+]/g, '');
  function waDigits(p) {
    let d = digits(p);
    if (!d) return '';
    if (String(p).trim().startsWith('+')) return d;
    if (d.startsWith('00')) return d.slice(2);
    if (d.startsWith('0')) return '49' + d.slice(1);
    return d;
  }
  /* Тип номера: мобильный или городской. У Германии мобильные — 015x, 016x, 017x
     в любой записи: +49, 0049, 0. У остальных стран — по коду страны и известным
     диапазонам. Чего не знаем — считаем мобильным: лучше лишний значок, чем
     спрятанный нужный.
     ⚠️ Побеждает самое длинное совпадение: городской Зальцбург 662 сильнее
     мобильного австрийского 66, польский мобильный 88 сильнее городского 8.
     ⚠️ Номер без кода страны считаем немецким — магазин работает по Германии. */
  const NOMERA = {
    // Германия: 015x/016x/017x — мобильные, 018x — служебные, 2…9 — города
    '49': { mob: ['15', '16', '17'], fix: ['18', '2', '3', '4', '5', '6', '7', '8', '9'] },
    // Австрия: мобильные перечислены по три знака, иначе 662 (Зальцбург) уедет в мобильные
    '43': { mob: ['650', '651', '652', '653', '655', '657', '659', '660', '661', '663', '664', '665', '666', '667', '668', '669', '67', '68', '69'], fix: ['1', '2', '3', '4', '5', '6', '7'] },
    '41': { mob: ['75', '76', '77', '78', '79'], fix: ['2', '3', '4', '5', '6', '7', '8', '9'] },
    '31': { mob: ['6'], fix: ['1', '2', '3', '4', '5', '7', '8', '9'] },
    '32': { mob: ['46', '47', '48', '49'], fix: ['1', '2', '3', '4', '5', '6', '7', '8', '9'] },
    '48': { mob: ['45', '50', '51', '53', '57', '60', '66', '69', '72', '73', '78', '79', '88'], fix: ['1', '2', '3', '4', '5', '6', '7', '8', '9'] },
    '420': { mob: ['60', '70', '72', '73', '77', '79'], fix: ['2', '3', '4', '5'] },
    '33': { mob: ['6', '7'], fix: ['1', '2', '3', '4', '5', '8', '9'] },
    // Италия: ноль — часть городского номера, а не выход на межгород
    '39': { mob: ['3'], fix: ['0'] },
    '34': { mob: ['6', '7'], fix: ['8', '9'] },
    '44': { mob: ['7'], fix: ['1', '2', '3', '8', '9'] },
  };
  const dlinaSovpadeniya = (spisok, s) => spisok.reduce((m, p) => (s.startsWith(p) && p.length > m ? p.length : m), 0);
  const kodStrany = (d) => [3, 2, 1].map((n) => d.slice(0, n)).find((k) => NOMERA[k]) || '';
  // 'mob' — мобильный, 'fix' — городской, 'net' — номера нет
  function tipNomera(p) {
    const raw = str(p).trim();
    const d = digits(raw);
    if (!d) return 'net';
    let kod = '49';
    let nac = d;
    if (raw.startsWith('+') || d.startsWith('00')) {
      const bez = raw.startsWith('+') ? d : d.slice(2);
      kod = kodStrany(bez);
      if (!kod) return 'mob';                  // страна незнакомая — не гадаем
      nac = bez.slice(kod.length);
    }
    const t = NOMERA[kod];
    if (!nac || !t) return 'mob';
    let m = dlinaSovpadeniya(t.mob, nac);
    let f = dlinaSovpadeniya(t.fix, nac);
    // «+49 (0) 351» и запись через ноль: ноль — выход на межгород. В Италии он
    // часть номера, поэтому сначала пробуем как есть и только потом без нуля.
    if (!m && !f && nac.startsWith('0')) {
      const bezNulya = nac.replace(/^0+/, '');
      m = dlinaSovpadeniya(t.mob, bezNulya);
      f = dlinaSovpadeniya(t.fix, bezNulya);
    }
    return f > m ? 'fix' : 'mob';
  }
  const messOf = (ct) => (ct && ct.mess && typeof ct.mess === 'object' ? ct.mess : PUSTAYA_MESS);
  // Показывать ли значок мессенджера. Пометка руками главнее типа номера.
  function pokazatMess(ct, kind) {
    const z = messOf(ct)[kind];
    if (z === 'da') return true;
    if (z === 'net') return false;
    return tipNomera(ct && ct.phone) === 'mob';
  }

  function linkHref(v) {
    const s = str(v).trim();
    if (!s) return '';
    if (/^https?:\/\//i.test(s)) return s;
    if (/^[\w.-]+\.[a-z]{2,}/i.test(s)) return 'https://' + s;
    return '';
  }
  function timeOptions(selected) {
    let html = '';
    for (let m = DAY_START; m <= DAY_END; m += 15) {
      const t = `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
      html += `<option value="${t}"${t === selected ? ' selected' : ''}>${t}</option>`;
    }
    return html;
  }
  /* ⭐03.11.2026 (этап 2). Звонок и встреча — только 08:00–20:00 по Берлину. Время вне окна
     (подставленное в обход списка или из старых данных) при сохранении прижимается к краю окна. */
  function clampTime(time) {
    const [hh, mm] = String(time || '').split(':').map(Number);
    if (!Number.isFinite(hh) || !Number.isFinite(mm)) return '10:00';
    const m = Math.min(DAY_END, Math.max(DAY_START, hh * 60 + mm));
    return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
  }
  // ближайшее удобное время звонка для выбранного дня
  function defaultSlot(days) {
    const today = dayKey(new Date());
    if (days > 0) return { date: addDaysKey(today, days), time: '10:00' };
    let m = Math.ceil((minutesOfDay(new Date()) + 30) / 15) * 15;
    if (m < DAY_START) m = DAY_START;
    if (m > DAY_END) return { date: addDaysKey(today, 1), time: '10:00' };
    return { date: today, time: `${pad(Math.floor(m / 60))}:${pad(m % 60)}` };
  }

  /* Листы на телефоне. Высоту берём по ВИДИМОЙ части экрана: когда открыта клавиатура,
     iOS оставляет layout-высоту прежней, и низ листа с кнопками уезжает под клавиатуру.
     visualViewport даёт настоящую видимую высоту и величину, на которую снизу «съедено».
     Ещё меряем панель кнопок, чтобы контент над ней прокручивался с запасом и не залезал под неё.

     ⭐22.09.2026. Почему окно сделки уезжало вниз на айфоне.
     Лист был прибит к НИЗУ: `bottom: --vvb`, высота `--vvh`. Верх при этом не задан вовсе,
     он получается вычитанием: верх = высота окна − отступ снизу − высота листа. В этой
     формуле три числа, и одно из них — `window.innerHeight` — на iOS при открытой
     клавиатуре неточно и по-разному врёт в Safari и в приложении с домашнего экрана.
     Ошибка в нём целиком уходила в ВЕРХ листа: окно съезжало вниз, сверху открывалась
     доска, а поле оказывалось впритык к клавиатуре.

     Теперь лист прибит к ВЕРХУ: `top = --vvt + отступ`, высота `--vvh − отступ`.
     Верх окна больше не вычисляется — он задан, и сдвинуться ему не от чего; низ сам
     встаёт ровно на границу клавиатуры. В расчёте участвуют только два числа
     visualViewport — высота видимой полосы и её смещение сверху.
     ⚠️`--vvb` остался для маленьких окон (.modal): им нужен и верхний, и нижний отступ,
     чтобы `margin:auto` поставил коробку по центру ВИДИМОЙ полосы, а не всего экрана.
     Высоту окна для него берём у documentElement.clientHeight — это ровно тот
     прямоугольник, относительно которого браузер ставит position:fixed. */
  function fitSheets() {
    const root = document.documentElement;
    zamokStranicy();
    vernutStranicu();
    const vv = window.visualViewport;
    if (vv) {
      root.style.setProperty('--vvh', Math.round(vv.height) + 'px');
      root.style.setProperty('--vvt', Math.max(0, Math.round(vv.offsetTop)) + 'px');
      root.style.setProperty('--vvp', Math.max(0, Math.round(stranicaSverhu())) + 'px');
      zapomnitPolosu();
    } else {
      root.style.removeProperty('--vvh');
      root.style.removeProperty('--vvt');
      root.style.removeProperty('--vvp');
    }
    root.style.setProperty('--kzap', zapasPodPolem() + 'px');
    for (const dlg of document.querySelectorAll('dialog[open]')) {
      const foot = dlg.querySelector('.sheet-foot, .cs-foot, .modal-foot');
      if (foot) dlg.style.setProperty('--foot-h', Math.ceil(foot.getBoundingClientRect().height) + 'px');
    }
    // ⭐Поля с текстом подгоняем здесь же: fitSheets зовут и при открытии листа,
    // и при смене видимой высоты — ровно тогда, когда высоту надо пересчитать.
    rostPoley(document);
  }
  /* ⭐Поле под клавиатурой. Главная ловушка iOS: при открытой клавиатуре layout-высота
     окна НЕ уменьшается, поэтому scrollIntoView считает поле «видимым», хотя его закрыла
     клавиатура. Видимую полосу берём у visualViewport: [offsetTop, offsetTop + height].

     ⚠️Поверх клавиатуры iOS рисует свою панель со стрелками и «Готово». Её высоту система
     не сообщает ни одним свойством, поэтому держим постоянный запас PANEL_IOS. Если
     visualViewport уже учёл панель, мы просто поднимем поле чуть выше — это безопасная
     сторона ошибки. Если на живом айфоне поле всё же упрётся в панель, крутить надо
     именно эту константу, других мест нет.

     ⚠️Прокручиваем ВНУТРЕННИЙ контейнер (.cs-scroll, .sheet-scroll, .log-rows, .cat-list),
     а не страницу: страница в приложении не прокручивается вовсе, и scrollIntoView на ней
     сдвигал бы всё окно вместе с шапкой карточки. */
  const PANEL_IOS = 50;    // серая панель iOS со стрелками и галочкой над клавиатурой
  const ZAPAS = 12;        // чтобы поле не липло к краю
  const ZAPAS_KLAV = 80;   // запас прокрутки под последним полем (--kzap), чтобы его было куда поднять

  /* ⭐23.09.2026. Серую панель iOS (стрелки ↑ ↓ и «Готово») система не показывает
     ни одним свойством, и в `visualViewport.height` она попадает не всегда. Поэтому
     запас под неё держим ВСЕГДА, пока курсор стоит в поле на сенсорном экране —
     в том числе с внешней клавиатурой, когда экранной клавиатуры нет, а панель есть. */
  const sensornyi = () => { try { return window.matchMedia('(pointer: coarse)').matches; } catch { return false; } };
  const poleVFokuse = () => { const el = document.activeElement; return Boolean(el && el.matches && el.matches('input, textarea, select')); };
  /* ⭐03.11.2026 (этап iOS). Поле «уезжало вверх» под шапку окна. Замер на симуляторе
     iOS 27 (iPhone SE, приложение с домашнего экрана и Safari): при открытой экранной
     клавиатуре `visualViewport.height` УЖЕ не включает серую панель «↑ ↓ ✓» — низ полосы
     стоит над ней. Прибавленные сверху 50 + 80 px подбрасывали поле на 130 px выше нужного,
     и на телефоне оно оказывалось прямо под шапкой. Теперь при экранной клавиатуре держим
     только ZAPAS_EKRAN; запас под панель (PANEL_IOS) остаётся для внешней клавиатуры —
     тогда панель лежит внизу поверх страницы, а видимая полоса не уменьшается. */
  const ZAPAS_EKRAN = 24;  // от поля до верха экранной клавиатуры (её панель уже вне полосы)
  const zapasNadKlav = () => (klaviaturaOtkryta() ? ZAPAS_EKRAN : PANEL_IOS + ZAPAS);
  const zapasPodPolem = () => (poleVFokuse() && sensornyi() ? zapasNadKlav() + ZAPAS_KLAV : 0);

  /* ⭐23.09.2026. Высоту клавиатуры считаем от полосы БЕЗ клавиатуры, а не от
     window.innerHeight: в приложении с домашнего экрана iOS это число меняет вместе
     с клавиатурой, и прежняя проверка `innerHeight - vv.height > 120` давала «клавиатуры
     нет» ровно тогда, когда она есть. Из-за этого запас под серую панель не держался,
     и поле оказывалось прямо под ней. */
  let polnayaPolosa = 0;
  function zapomnitPolosu() {
    const vv = window.visualViewport;
    if (!vv || poleVFokuse()) return;
    polnayaPolosa = Math.max(polnayaPolosa, Math.round(vv.height));
  }

  /* ⭐23.09.2026. Пока открыто окно, страница под ним не прокручивается вовсе.
     iOS при появлении клавиатуры сам прокручивает страницу, чтобы показать поле, —
     и утаскивает за собой всё окно. Замок снимает саму возможность, а `vernutStranicu()`
     возвращает на ноль, если система всё-таки прокрутила. */
  function zamokStranicy() {
    document.documentElement.classList.toggle('is-locked', Boolean(document.querySelector('dialog[open]')));
  }
  function vernutStranicu() {
    const se = document.scrollingElement || document.documentElement;
    if (window.scrollY || se.scrollTop) {
      try { window.scrollTo(0, 0); } catch {}
      se.scrollTop = 0;
    }
  }
  /* Верх видимой полосы В КООРДИНАТАХ СТРАНИЦЫ.
     ⭐23.09.2026. Окно ставится именно по этому числу, а не по `offsetTop`, и само окно
     больше не `position: fixed`, а `absolute`. Почему: как iOS рисует `fixed`, когда
     видимая полоса сдвинута, — вопрос без надёжного ответа (в одних случаях элемент
     едет вместе с полосой, в других остаётся на месте), и compensация то не срабатывает,
     то срабатывает дважды. У `absolute` этой неопределённости нет вовсе: `pageTop` —
     это по определению та строка страницы, с которой начинается видимая часть экрана,
     и элемент, поставленный на неё, окажется вверху экрана при любом поведении системы. */
  function stranicaSverhu() {
    const vv = window.visualViewport;
    if (!vv) return 0;
    if (typeof vv.pageTop === 'number' && Number.isFinite(vv.pageTop)) return vv.pageTop;
    return (window.scrollY || 0) + (vv.offsetTop || 0);
  }

  function vidimayaPolosa() {
    const vv = window.visualViewport;
    if (!vv) return { verh: 0, niz: window.innerHeight };
    return { verh: vv.offsetTop, niz: vv.offsetTop + vv.height };
  }
  /* ⭐Запас под панель «↑ ↓ Готово» держим ТОЛЬКО при открытой клавиатуре.
     До 21.09.2026 он вычитался всегда, и при простом клике по полю без клавиатуры
     содержимое без причины уезжало на 48 px — это и читалось как «панель скачет».
     Порог 120 px: меньше — это панель браузера, а не клавиатура. */
  function klaviaturaOtkryta() {
    const vv = window.visualViewport;
    if (!vv || !polnayaPolosa) return false;
    return polnayaPolosa - vv.height > 120;
  }
  /* ⭐Собираем ВСЕ вложенные прокрутки, а не одну ближайшую: в карточке
     клиента их две (список каталога внутри .cs-scroll). Если ближайшая уже докрутилась
     до края, поле поднимает следующая — раньше в этом случае поле так и оставалось под клавиатурой. */
  function prokrutkiVverh(el) {
    const out = [];
    for (let p = el.parentElement; p; p = p.parentElement) {
      const st = getComputedStyle(p);
      if (/(auto|scroll)/.test(st.overflowY) && p.scrollHeight > p.clientHeight + 1) out.push(p);
      if (p.tagName === 'DIALOG') break;
    }
    return out;
  }
  /* ⭐22.09.2026. Поля с текстом растут по содержимому.
     Раньше «О чём говорили», «О чём договорились», «Что хочет купить», «О клиенте»
     и «Примечание» были фиксированными (rows=2/3) и прокручивались внутри: длинную
     запись приходилось листать в окошке высотой три строки, а уже сохранённый текст
     при открытии карточки был виден только началом.
     ⚠️ Сначала height:auto, потом по scrollHeight — иначе поле умеет только расти
     и никогда не уменьшается. Рамки добавляем отдельно: при box-sizing:border-box
     scrollHeight их не учитывает.
     ⚠️ Невидимое (закрытый диалог) не меряем: там scrollHeight = 0 и поле схлопнулось бы. */
  const rostPamyat = new WeakMap();
  function rostPolya(el) {
    if (!el || el.tagName !== 'TEXTAREA' || !el.isConnected) return;
    if (!el.getClientRects().length) return;
    /* ⚠️ Мерить высоту — это принудительный пересчёт раскладки, а зовут нас часто
       (четыре раза на каждый фокус). Если с прошлого раза не изменились ни текст,
       ни ширина поля — выходим, ничего не трогая: иначе лишняя работа в этот момент
       успевает сдвинуть отправку правки и проиграть гонку второму устройству. */
    const otpechatok = `${el.clientWidth}|${el.value.length}|${el.value.slice(-32)}`;
    if (rostPamyat.get(el) === otpechatok) return;
    rostPamyat.set(el, otpechatok);
    const ramki = el.offsetHeight - el.clientHeight;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight + ramki}px`;
  }
  function rostPoley(root) {
    const gde = root && root.querySelectorAll ? root : document;
    gde.querySelectorAll('textarea').forEach(rostPolya);
  }

  /* ⭐Где сейчас курсор внутри поля. Нужно только когда поле выросло выше экрана:
     тогда на виду держим строку с курсором, а не всё поле целиком.
     Считаем зеркалом: копия текста до курсора в невидимом блоке с теми же шрифтом,
     шириной и отступами — offsetTop метки и есть строка курсора. */
  let zerkalo = null;
  const ZERKALO_SVOYSTVA = ['fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'letterSpacing',
    'lineHeight', 'textTransform', 'textIndent', 'paddingTop', 'paddingRight', 'paddingBottom',
    'paddingLeft', 'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth', 'boxSizing'];
  function karetka(el) {
    try {
      const st = getComputedStyle(el);
      if (!zerkalo) {
        zerkalo = document.createElement('div');
        zerkalo.setAttribute('aria-hidden', 'true');
        zerkalo.style.cssText = 'position:absolute;top:-9999px;left:-9999px;visibility:hidden;white-space:pre-wrap;overflow-wrap:anywhere;';
        document.body.appendChild(zerkalo);
      }
      for (const k of ZERKALO_SVOYSTVA) zerkalo.style[k] = st[k];
      zerkalo.style.width = `${el.clientWidth}px`;
      const doKursora = el.value.slice(0, el.selectionEnd == null ? el.value.length : el.selectionEnd);
      zerkalo.textContent = doKursora;
      const metka = document.createElement('span');
      metka.textContent = '\u200b';
      zerkalo.appendChild(metka);
      const stroka = parseFloat(st.lineHeight) || parseFloat(st.fontSize) * 1.35 || 20;
      return { y: metka.offsetTop, stroka };
    } catch { return null; }
  }
  /* Что именно держим на виду: обычно всю обёртку поля, а если поле переросло экран —
     три строки вокруг курсора. */
  function celFokusa(el, box) {
    const r = box.getBoundingClientRect();
    const { verh, niz } = vidimayaPolosa();
    const polosa = niz - verh;
    if (el.tagName !== 'TEXTAREA' || r.height <= polosa - 60) return r;
    const k = karetka(el);
    if (!k) return r;
    const er = el.getBoundingClientRect();
    const top = er.top + k.y - k.stroka;
    return { top, bottom: top + k.stroka * 3, height: k.stroka * 3 };
  }

  function keepFocusVisible() {
    const el = document.activeElement;
    if (!el || !el.matches || !el.matches('input, textarea, select')) return;
    const box = el.closest('.cat-pick') || el.closest('.f') || el;
    const spisok = prokrutkiVverh(box);
    if (!spisok.length) { if (box.scrollIntoView) box.scrollIntoView({ block: 'nearest' }); return; }
    // над экранной клавиатурой — ZAPAS_EKRAN, с внешней — запас под серую панель iOS
    const hochem = poleVFokuse() && sensornyi() ? zapasNadKlav() : ZAPAS;
    for (const cont of spisok) {
      const r = celFokusa(el, box);
      const c = cont.getBoundingClientRect();
      const { verh, niz } = vidimayaPolosa();
      /* ⚠️На узкой полосе полного запаса просто нет: телефон боком с клавиатурой
         оставляет 214 px, а поле «О клиенте» занимает 90 из них. Тогда держим
         столько запаса, сколько остаётся, — но поле обязано быть видно целиком,
         иначе «подняли над клавиатурой» превращается в «увели за верхний край». */
      const zapas = Math.max(ZAPAS, Math.min(hochem, niz - verh - r.height - ZAPAS));
      // Нижняя граница — что кончится раньше: видимая полоса или сам контейнер.
      const nizOk = Math.min(niz - zapas, c.bottom - ZAPAS);
      const verhOk = Math.max(verh, c.top) + ZAPAS;
      let sdvig = 0;
      if (r.bottom > nizOk) sdvig = r.bottom - nizOk;
      else if (r.top < verhOk) sdvig = r.top - verhOk;
      if (!sdvig) return;                                  // поле уже целиком на виду
      const bylo = cont.scrollTop;
      cont.scrollTop = bylo + sdvig;
      // Докрутили сколько надо — выше лезть незачем.
      if (Math.abs(cont.scrollTop - bylo) >= Math.abs(sdvig) - 1) return;
    }
  }
  /* ⚠️Возвращаем поле в вид только когда видимая полоса УМЕНЬШИЛАСЬ, то есть клавиатура
     вылезла. При закрытии полоса растёт — трогать прокрутку нельзя, иначе позиция прыгает. */
  let poslednyaya = 0;
  /* ⚠️Клавиатура на iOS выезжает примерно 300 мс. Одной проверки через 60 мс мало:
     в этот момент экран ещё полный, поле считается видимым, мы ничего не двигаем —
     а потом клавиатура его закрывает. Поэтому проверяем несколько раз за полсекунды.
     Это же держит поле на виду при переходе стрелками ↑ ↓ на самой клавиатуре. */
  const SROKI_PODGONKI = [0, 60, 180, 320, 500];
  let fitTimers = [];
  const fitSoon = () => {
    fitTimers.forEach(clearTimeout);
    fitTimers = SROKI_PODGONKI.map((ms) => setTimeout(() => { fitSheets(); keepFocusVisible(); diagObnovit(); }, ms));
  };
  const onViewportResize = () => {
    fitSheets();
    diagObnovit();
    const h = vidimayaPolosa().niz - vidimayaPolosa().verh;
    if (!poslednyaya || h <= poslednyaya + 1) keepFocusVisible();
    poslednyaya = h;
  };
  /* ⭐Щипок и двойной тап не должны масштабировать приложение.
     Метатега viewport для этого мало: Safari на iOS с некоторых версий разрешает
     масштабирование даже при user-scalable=no. Поэтому глушим жест напрямую.
     touch-action:manipulation на body (см. app.css) убирает двойной тап. */
  function zapretMasshtaba() {
    for (const zhest of ['gesturestart', 'gesturechange', 'gestureend']) {
      document.addEventListener(zhest, (e) => { e.preventDefault(); }, { passive: false });
    }
  }

  /* ⭐23.09.2026. Диалоги открываются и закрываются из десятка мест, а замок страницы,
     пересчёт полосы и панель диагностики нужны при каждом таком случае. Вместо того
     чтобы дописывать вызов в каждое место, следим за атрибутом `open` у диалогов. */
  function sleditZaOknami() {
    if (!window.MutationObserver) return;
    const nabl = new MutationObserver(() => {
      zamokStranicy();
      fitSheets();
      diagNaverh();
      toastNaverh();
    });
    nabl.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });
  }

  function bindViewport() {
    zapretMasshtaba();
    sleditZaOknami();
    fitSheets();
    window.addEventListener('resize', onViewportResize);
    window.addEventListener('orientationchange', fitSoon);
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', onViewportResize);
      window.visualViewport.addEventListener('scroll', () => { fitSheets(); diagObnovit(); });
    }
    diagStart();
    // клавиатура открывается после фокуса, размеры приходят с задержкой
    document.addEventListener('focusin', fitSoon);
    document.addEventListener('focusout', fitSoon);
    /* ⭐Поле растёт прямо во время набора и вставки.
       Слушаем на всём документе с перехватом: поля перерисовываются вместе с карточкой,
       вешать обработчик на каждое — значит потерять его при первой же перерисовке. */
    document.addEventListener('input', (e) => {
      if (e.target && e.target.tagName === 'TEXTAREA') {
        rostPolya(e.target);
        keepFocusVisible();
      }
    }, true);
  }

  /* ===================================================================
     ⭐23.09.2026. Диагностика клавиатуры (часть 1 задания от владельца).
     Включается в Настройках, по умолчанию выключена, состояние лежит только
     на этом устройстве (localStorage), в базу не пишется и никуда не уходит.

     Зачем: подделанная клавиатура на стенде не ловит того, что происходит
     на настоящем айфоне. Панель показывает живые числа, по которым видно,
     какое именно число врёт: высоту окна, видимую полосу, её сдвиг, прокрутку
     страницы и положение самого окна и поля с курсором.

     ⚠️Панель должна быть видна поверх открытого окна. Ни `z-index`, ни `popover`
     этого не дают: окно, открытое через `showModal()`, живёт в верхнем слое и рисуется
     поверх и того, и другого (проверено на стенде: панель-popover оказывалась ПОД
     карточкой). Единственный надёжный способ — положить панель ВНУТРЬ самого окна;
     когда окон нет, она живёт в body. Этим занимается `diagNaverh()`, его зовёт
     наблюдатель за атрибутом `open` у диалогов. */
  const DIAG_KEY = 'exded-crm-diag-klaviatura';
  const DIAG_MESTO = 'exded-crm-diag-mesto';
  let diagEl = null;
  const diagVkl = () => { try { return localStorage.getItem(DIAG_KEY) === '1'; } catch { return false; } };
  const standalone = () => {
    try {
      return Boolean(window.navigator.standalone) || window.matchMedia('(display-mode: standalone)').matches;
    } catch { return false; }
  };
  function diagPostroit() {
    if (diagEl) return diagEl;
    const el = document.createElement('div');
    el.id = 'diag-kb';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<b>Диагностика клавиатуры</b><pre></pre><i>потяните, чтобы сдвинуть</i>';
    document.body.appendChild(el);
    diagEl = el;
    diagTashchit(el);
    try {
      const mesto = localStorage.getItem(DIAG_MESTO);
      if (mesto === 'niz') el.classList.add('is-niz');
    } catch {}
    return el;
  }
  // перетаскивание пальцем: запоминаем только «вверху» или «внизу»
  function diagTashchit(el) {
    let start = null;
    el.addEventListener('pointerdown', (e) => { start = e.clientY; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointerup', (e) => {
      if (start === null) return;
      const put = e.clientY - start;
      start = null;
      if (Math.abs(put) < 24) return;
      const niz = put > 0;
      el.classList.toggle('is-niz', niz);
      try { localStorage.setItem(DIAG_MESTO, niz ? 'niz' : 'verh'); } catch {}
    });
  }
  function diagNaverh() {
    if (!diagVkl() || !diagEl) return;
    const dlg = Array.from(document.querySelectorAll('dialog[open]')).pop() || document.body;
    if (diagEl.parentElement !== dlg) dlg.appendChild(diagEl);
  }
  function diagPokazat(on) {
    const el = on ? diagPostroit() : diagEl;
    if (!el) return;
    el.classList.toggle('is-on', Boolean(on));
    if (on) { diagNaverh(); diagObnovit(); }
  }
  const diagChislo = (v) => (typeof v === 'number' && Number.isFinite(v) ? Math.round(v * 10) / 10 : '—');
  function diagObnovit() {
    if (!diagVkl() || !diagEl) return;
    const vv = window.visualViewport;
    const se = document.scrollingElement || document.documentElement;
    const okno = document.querySelector('dialog[open]');
    const or = okno ? okno.getBoundingClientRect() : null;
    const el = document.activeElement;
    const pr = el && el.matches && el.matches('input, textarea, select') ? el.getBoundingClientRect() : null;
    const stroki = [
      `innerHeight   ${diagChislo(window.innerHeight)}   clientH ${diagChislo(document.documentElement.clientHeight)}`,
      `vv.height     ${diagChislo(vv && vv.height)}   offsetTop ${diagChislo(vv && vv.offsetTop)}`,
      `vv.pageTop    ${diagChislo(vv && vv.pageTop)}   scale ${diagChislo(vv && vv.scale)}`,
      `scrollY       ${diagChislo(window.scrollY)}   scrollTop ${diagChislo(se && se.scrollTop)}`,
      `окно   верх ${or ? diagChislo(or.top) : '—'}  низ ${or ? diagChislo(or.bottom) : '—'}`,
      `поле   верх ${pr ? diagChislo(pr.top) : '—'}  низ ${pr ? diagChislo(pr.bottom) : '—'}`,
      `standalone ${standalone() ? 'да' : 'нет'}   клавиатура ${klaviaturaOtkryta() ? diagChislo(polnayaPolosa - (vv ? vv.height : 0)) : 'нет'}`,
    ];
    const pre = diagEl.querySelector('pre');
    if (pre) pre.textContent = stroki.join('\n');
  }
  function diagStart() {
    if (!diagVkl()) return;
    diagPokazat(true);
    diagNaverh();
  }

  let toastTimer = null;
  /* ⭐04.11.2026 (v28). Сообщение жило в body и рисовалось ПОД открытой карточкой: окно через
     `showModal()` стоит в верхнем слое, z-index туда не достаёт. На телефоне карточка во весь
     экран, поэтому ни «PF0002 готов», ни ошибки документа видно не было: кнопка «молчала».
     Кладём сообщение внутрь верхнего окна, как панель диагностики (`diagNaverh`), а не
     popover: всё вне модального окна инертно, кнопка «Отправить» в сообщении не нажалась бы. */
  function toastNaverh() {
    const el = $('#toast');
    if (!el) return;
    const dlg = Array.from(document.querySelectorAll('dialog[open]')).pop() || document.body;
    if (el.parentElement !== dlg) dlg.appendChild(el);
  }
  function toast(text, type = '', action = null, ms = 0) {
    const el = $('#toast');
    toastNaverh();
    el.textContent = text;
    if (action) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = action.label;
      b.addEventListener('click', () => { el.className = 'toast'; action.fn(); });
      el.appendChild(b);
    }
    el.className = `toast show ${type}`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.className = 'toast'; }, ms || (type === 'err' ? 6000 : action ? 5000 : 2600));
  }

  /* ===================================================================
     Каталог товаров с сайта exded.com (WooCommerce Store API, без ключей).
     Живой запрос при запуске, копия в localStorage на сутки, обновление в фоне.
     Цены магазина — БРУТТО (с 19% НДС), поэтому у позиции ставим пометку gross.
     Если каталог не ответил, товар вписывается руками — это запасной путь, не ошибка.
     =================================================================== */
  const catalog = { items: [], at: null, status: 'idle', error: '' };
  const catPick = { open: false };      // раскрыт ли список товаров в карточке

  function catalogUrl() {
    const cfg = window.EXDED_CRM_CONFIG || {};
    return String(cfg.catalogUrl || CAT_URL).replace(/\/+$/, '');
  }

  // В артефакте claude.ai страница живёт с origin null: магазин не может выписать разрешение
  // на такой адрес, запрос всё равно отказался бы. Не ходим вовсе — ни ошибок, ни повторов.
  function catalogBlocked() {
    const cfg = window.EXDED_CRM_CONFIG || {};
    if (cfg.catalogUrl) return '';                       // адрес задан явно (проверки, свой источник)
    if (location.origin === 'null' || location.protocol === 'file:') return 'artifact';
    if (window.claude && typeof window.claude.use === 'function') return 'artifact';
    return '';
  }

  function readCatalogCache() {
    try {
      const raw = JSON.parse(localStorage.getItem(CAT_KEY) || 'null');
      if (raw && Array.isArray(raw.items) && raw.items.length) return raw;
    } catch {}
    return null;
  }

  function priceFromStore(p) {
    if (!p) return { price: null, from: false };
    const unit = Number.isFinite(p.currency_minor_unit) ? p.currency_minor_unit : 2;
    const range = p.price_range;
    const raw = range ? range.min_amount : p.price;
    const n = Number(raw);
    if (!Number.isFinite(n)) return { price: null, from: Boolean(range) };
    return { price: Math.round(n) / Math.pow(10, unit), from: Boolean(range && range.min_amount !== range.max_amount) };
  }

  async function fetchCatalog() {
    const q = String.fromCharCode(63);
    const amp = String.fromCharCode(38);
    const fields = 'id,name,sku,type,prices,is_in_stock';
    const out = [];
    for (let page = 1; page <= 5; page += 1) {
      const url = `${catalogUrl()}${q}per_page=100${amp}page=${page}${amp}_fields=${fields}`;
      const res = await fetch(url, { credentials: 'omit', cache: 'no-store' });
      if (!res.ok) throw new Error('сайт ответил ' + res.status);
      const rows = await res.json();
      if (!Array.isArray(rows) || !rows.length) break;
      for (const r of rows) {
        const { price, from } = priceFromStore(r.prices);
        out.push({ id: r.id, name: String(r.name || '').trim(), sku: String(r.sku || ''), price, from: from || undefined, stock: r.is_in_stock !== false });
      }
      if (rows.length < 100) break;
    }
    return out;
  }

  async function loadCatalog({ background = false } = {}) {
    if (catalogBlocked()) {
      catalog.status = 'off';
      catalog.items = [];
      refreshCatalogUI();
      return;
    }
    const cached = readCatalogCache();
    if (cached && !catalog.items.length) {
      catalog.items = cached.items;
      catalog.at = cached.at;
      catalog.status = 'ok';
    }
    const fresh = cached && cached.at && Date.now() - Date.parse(cached.at) < CAT_TTL;
    if (fresh && background) return;            // копия свежая, в фоне не дёргаем
    if (!catalog.items.length) catalog.status = 'loading';
    try {
      const items = await fetchCatalog();
      if (items.length) {
        catalog.items = items;
        catalog.at = nowIso();
        catalog.status = 'ok';
        catalog.error = '';
        try { localStorage.setItem(CAT_KEY, JSON.stringify({ at: catalog.at, items })); } catch {}
      }
    } catch (err) {
      catalog.error = (err && err.message) || 'нет связи';
      if (!catalog.items.length) catalog.status = 'error';
    }
    refreshCatalogUI();
  }

  // Пустой запрос — весь каталог: владелец хочет листать модели глазами, как на сайте.
  function catalogFind(q) {
    const words = String(q || '').toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return catalog.items.slice();
    const hit = catalog.items.filter((it) => {
      const hay = (it.name + ' ' + it.sku).toLowerCase();
      return words.every((w) => hay.includes(w));
    });
    return hit.sort((a, b) => a.name.length - b.name.length);
  }

  /* ===================================================================
     Данные: клиент = компания и люди, внутри — массив сделок
     =================================================================== */
  const state = {
    clients: new Map(),
    trash: new Map(),          // ⭐03.11.2026: клиенты в корзине (data.trashed_at) — не на доске, не в поиске
    search: '',
    tab: 'work',
    openId: null,
    openDeal: null,
  };
  let store = null;
  const dirty = new Map();       // id -> Set полей, ещё не отправленных
  /* ⭐03.11.2026 (этап iOS). Сделки и история уходят в базу РАЗНИЦЕЙ, а не списком целиком.
     Раньше уходил весь список: на iPhone правили «Счёт №», на Mac в ту же секунду «Сумму» —
     кто сохранял вторым, тот возвращал старую сумму (проверено на живой базе). Так же терялись
     сделка, добавленная в эту минуту на другом устройстве или заявкой с сайта, и заметка в истории.
     Теперь patch() сравнивает старый и новый список и запоминает: какие поля каких сделок
     изменились, какие сделки добавлены и удалены, какие записи истории добавлены и удалены.
     Базе уходит только это (crm_merge_v3, 14_sliyanie-sdelok-istoriya.sql). */
  const dealOps = new Map();     // id клиента -> Map(id сделки -> { keys: Set, add, del })
  const dealsWhole = new Set();  // id клиента: разницу посчитать нельзя — список целиком
  const logOps = new Map();      // id клиента -> { add: Set, del: Set, upd: Set } (id записей)
  const logWhole = new Set();
  /* Сделки, которые уже были в базе (пришли из хранилища или ушли туда нашим сохранением).
     Полную копию сделки отдаём только для НОВОЙ — ни разу не сохранённой. Сделку из этого списка,
     которую в эту секунду удалили на другом устройстве, правка поля не воскрешает. */
  const dealsInDb = new Map();   // id клиента -> Set id сделок
  const noteDealsInDb = (id, deals) => {
    if (!Array.isArray(deals)) return;
    const set = dealsInDb.get(id) || new Set();
    for (const d of deals) if (d && d.id) set.add(d.id);
    dealsInDb.set(id, set);
  };
  /* ⭐03.11.2026 (этап iOS). Чем человек работал последним — пальцем/мышью или клавиатурой.
     После касания рамку фокуса не показываем: ни на звезде VIP при открытии карточки,
     ни на карточке доски, куда браузер возвращает фокус после закрытия окна. */
  let lastInputPointer = false;
  document.addEventListener('pointerdown', () => { lastInputPointer = true; }, true);
  document.addEventListener('keydown', (e) => { if (!['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) lastInputPointer = false; }, true);
  document.addEventListener('close', (e) => {
    if (!lastInputPointer || !(e.target instanceof HTMLDialogElement)) return;
    requestAnimationFrame(() => { const a = document.activeElement; if (a && a.closest && a.closest('.card')) a.blur(); });
  }, true);
  // что мы записали последним: если из базы вернулось другое, значит кто-то правил
  // то же поле в это же время — скажем об этом и покажем свежее значение
  const lastSent = new Map();    // id -> { at, values: { поле: json } }
  const CLASH_WINDOW = 90 * 1000;
  const inflight = new Map();    // id -> updated_at отправляемой версии
  const skippedBusy = new Set(); // из базы пришло, пока здесь шло сохранение: принять после него
  const creating = new Set();
  const deleting = new Set();
  const korbBusy = new Set();    // в корзину / из корзины прямо сейчас: живая синхронизация не перекладывает
  const saveTimers = new Map();
  const migrating = new Set();   // документы первой схемы, переписываемые под новую
  let appStarted = false;

  const isClosed = (d) => CLOSED.includes(d.status);
  const isOpen = (d) => !isClosed(d);

  // Две цены у позиции: list_price — каталожная (справка, руками не правится,
  // застывает в момент добавления), price — договорная по этой сделке.
  // В расчёт идёт договорная, если она вписана, иначе каталожная.
  const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : parseAmount(v));

  /* ⭐22.09.2026. НДС считался дважды. Разбор:
     цены магазина exded.com — БРУТТО, с НДС 19 %. Пометка `gross` у позиции говорит
     только одно: вписанное в поле число — это уже с НДС или ещё без него.
     Беда была в том, что переключатель менял ПОМЕТКУ, не трогая само число: товар брался
     из каталога за 21 099 € брутто, человек переключал на «нетто» — и те же 21 099
     начинали считаться суммой без НДС, к которой CRM добавляла НДС ещё раз (25 049,50).
     Каталожная цена при этом всегда сравнивалась как брутто, поэтому подсказка
     «Каталог 21 099 € −49 €» выглядела правдоподобно и ничего не выдавала.

     Теперь:
     • list_price ВСЕГДА хранится так, как отдал магазин, — брутто. На экран и в сравнение
       он идёт через listPokaz(), то есть в том же виде, что и цена позиции;
     • переключатель пересчитывает само число (21 099 брутто ↔ 17 730,25 нетто),
       поэтому Нетто / НДС / Брутто от него не меняются вовсе;
     • ⚠️пометка у СТАРЫХ, уже сохранённых позиций не трогается: их суммы остаются
       такими, какими владелец их видел. Подозрительные перечислены в выгрузке. */
  const VAT_STAVKA = 0.19;
  const r2 = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;
  const netIzBrutto = (v) => r2(Number(v) / (1 + VAT_STAVKA));
  const bruttoIzNet = (v) => r2(Number(v) * (1 + VAT_STAVKA));
  // каталожная цена в том виде, в каком показана цена позиции
  const listPokaz = (it) => (Number.isFinite(it.list_price) ? (it.gross ? r2(it.list_price) : netIzBrutto(it.list_price)) : null);
  const itemPrice = (it) => (Number.isFinite(it.price) ? it.price : listPokaz(it));

  function normalizeItem(it) {
    const x = { id: uid(), name: '', qty: 1, price: null, list_price: null, base: null, gross: false, product_id: null, sku: '', ...it };
    x.id = x.id || uid();
    x.name = str(x.name);
    x.qty = parseQty(x.qty);
    x.price = num(x.price);
    x.list_price = num(x.list_price);
    /* ⭐22.09.2026. base — опорная цена позиции, ВСЕГДА в брутто.
       Пометка брутто/нетто после этого решает только одно: каким числом цену
       показать в поле. Без опоры переключатель терял копейку: 12 480,50 брутто
       переводятся в 10 487,82 нетто, а обратно из них выходит 12 480,51 — ни одно
       нетто с двумя знаками не даёт ровно 12 480,50. С опорой итог не меняется вовсе.
       ⚠️У позиций, сохранённых раньше, её нет — они считаются по-прежнему. */
    x.base = num(x.base);
    x.gross = Boolean(x.gross);           // цена из магазина — с НДС 19%; пересчёт в нетто будет в документах
    x.product_id = Number.isFinite(x.product_id) ? x.product_id : null;
    x.sku = str(x.sku);
    return x;
  }

  function normalizeDeal(d, fallbackCreated) {
    const born = (d && d.created_at) || fallbackCreated || nowIso();
    const x = {
      id: uid(), title: '', product: '', invoice_no: '', amount: null, auto: false,
      status: 'work', status_at: null, agreed: '', next: null,
      lost_reason: '', lost_at: null, returned_at: null,
      items: [], docs: [], doc_note: '', created_at: born, closed_at: null,
      ...d,
    };
    x.id = x.id || uid();
    if (!STATUS_KEYS.includes(x.status)) x.status = 'work';
    x.title = str(x.title);
    x.product = str(x.product);
    x.invoice_no = str(x.invoice_no);
    x.agreed = str(x.agreed);
    x.lost_reason = str(x.lost_reason);
    x.amount = typeof x.amount === 'number' && Number.isFinite(x.amount) ? x.amount : parseAmount(x.amount);
    x.items = (Array.isArray(x.items) ? x.items : []).filter(Boolean).map(normalizeItem);
    x.doc_note = str(x.doc_note);
    x.docs = (Array.isArray(x.docs) ? x.docs : []).filter(Boolean).map(normalizeDocRec);
    // Документы, выпущенные до 18.09.2026, хранят тему с кириллицей — в PDF она
    // печаталась вопросительными знаками. Чиним только тему: номера, суммы, даты,
    // позиции и реквизиты остаются как были.
    if (window.ExdedDocs) {
      x.docs = x.docs.map((doc, i) => {
        if (!ExdedDocs.unsupported(doc.subject).length) return doc;
        const ag = x.docs.slice(0, i).filter((y) => y.kind === 'angebot').slice(-1)[0];
        return { ...doc, subject: doc.kind === 'proforma' && ag ? `zum Angebot ${ag.no}` : '' };
      });
    }
    if (x.next && (!x.next.at || x.next.done)) x.next = null;
    if (x.next) x.next = { at: x.next.at, kind: x.next.kind === 'meeting' ? 'meeting' : 'call' };
    if (!x.status_at) x.status_at = x.created_at;
    if (isClosed(x)) { if (!x.closed_at) x.closed_at = x.status_at; } else x.closed_at = null;
    if (x.status !== 'lost') x.lost_at = null;   // «вернётся через 3 месяца» считается только у минуса
    return x;
  }

  // название сделки: своё, иначе по товару, иначе по дате
  function dealTitle(d) {
    const t = str(d.title).trim();
    if (t) return t;
    const p = str(d.product).trim().replace(/\s+/g, ' ');
    if (p) return p.length > 48 ? p.slice(0, 47).replace(/[\s,;]+\S*$/, '') + '…' : p;
    return `Сделка от ${shortDate(new Date(d.created_at))}`;
  }

  /* Пометка о мессенджерах у контакта. Старые карточки отмечали канал списком
     channels — переносим: отмеченный канал значит «есть». Снятый не значит «нет»:
     его чаще просто не отмечали, поэтому остаётся «не знаю».
     ⚠️ Пометка живёт только в CRM: в документы и на сайт она не уходит. */
  function normalizeMess(m, channels) {
    const src = m && typeof m === 'object' ? m : {};
    const ch = Array.isArray(channels) ? channels : [];
    const odna = (v, staroe) => (v === 'da' || v === 'net' ? v : (staroe ? 'da' : ''));
    return {
      wa: odna(src.wa, ch.includes('whatsapp')),
      tg: odna(src.tg, ch.includes('telegram')),
      sprosili_wa: Boolean(src.sprosili_wa),
      sprosili_tg: Boolean(src.sprosili_tg),
    };
  }

  function normalize(d) {
    const src = d && typeof d === 'object' ? d : {};
    const legacy = !Array.isArray(src.deals);
    const c = {
      company: '', vip: false, contacts: [], log: [], about: '',
      links: null, billing: null, deals: [], orders: [],
      created_at: null, updated_at: null, last_contact_at: null,
      ...src,
    };
    c.company = str(c.company);
    c.about = str(c.about);
    c.vip = Boolean(c.vip);
    if (!Array.isArray(c.contacts)) c.contacts = [];
    if (!Array.isArray(c.log)) c.log = [];
    // ⭐28.11.2026 (защита): dm и main только да/нет — они попадают в разметку без esc (aria-pressed)
    c.contacts = c.contacts.filter(Boolean).map((ct) => ({ id: ct.id || uid(), name: '', role: '', phone: '', email: '', dm: false, main: false, channels: [], ...ct, dm: Boolean(ct.dm), main: Boolean(ct.main), channels: Array.isArray(ct.channels) ? ct.channels : [], mess: normalizeMess(ct.mess, ct.channels) }));
    c.log = c.log.filter((e) => e && e.text !== undefined).map((e) => ({ id: e.id || uid(), at: e.at || c.created_at || nowIso(), text: String(e.text) }));
    // Заказы магазина: только строка для глаз, хозяин заказов — WooCommerce
    if (!Array.isArray(c.orders)) c.orders = [];
    c.orders = c.orders.filter((o) => o && (o.id !== undefined || o.number)).map((o) => ({
      id: str(o.id || o.number),
      number: str(o.number || o.id),
      total: typeof o.total === 'number' && Number.isFinite(o.total) ? o.total : parseAmount(o.total),
      at: o.at || null,
      url: str(o.url),
      status: str(o.status),
    })).sort((a, b) => Date.parse(b.at || 0) - Date.parse(a.at || 0));

    const links = c.links && typeof c.links === 'object' ? c.links : {};
    c.links = {};
    for (const l of LINKS) c.links[l.key] = str(links[l.key]).trim();

    const bill = c.billing && typeof c.billing === 'object' ? c.billing : {};
    c.billing = {};
    for (const b of BILLING) c.billing[b.key] = str(bill[b.key]).trim();

    c.istochniki = normalizeIstochniki(c.istochniki);

    if (legacy) {
      // первая схема: сделка лежала прямо на клиенте. Ничего не теряем, id сделки = id клиента,
      // чтобы два устройства получили один и тот же результат миграции.
      const one = {};
      for (const k of LEGACY_DEAL_KEYS) if (src[k] !== undefined) one[k] = src[k];
      one.id = src.id || uid();
      one.created_at = c.created_at || src.status_at || nowIso();
      if (CLOSED.includes(one.status)) one.closed_at = src.status_at || src.lost_at || null;
      c.deals = [normalizeDeal(one, c.created_at)];
    } else {
      c.deals = src.deals.filter(Boolean).map((x) => normalizeDeal(x, c.created_at));
    }
    /* ⭐Клиенту без сделок нормализация дорисовывает одну пустую: на неё опирается
       половина приложения (activeDeal, карточка, переключатель сделок), убрать нельзя.
       Но на доске это была бы пустая карточка в «В работе» — а у возвратов с сайта
       сделки нет по смыслу. Метим её auto:true, и доска покажет такого человека
       отдельной строкой. Как только в сделку что-то впишут, метка перестаёт работать
       (см. sdelkaPustaya) и карточка появляется обычным порядком. */
    if (!c.deals.length) c.deals = [normalizeDeal({ id: c.id || uid(), auto: true }, c.created_at)];
    // поля первой схемы на клиенте больше не нужны — они уже внутри сделки
    for (const k of LEGACY_DEAL_KEYS) delete c[k];
    c.schema = 2;
    Object.defineProperty(c, '__legacy', { value: legacy, enumerable: false, configurable: true });
    return c;
  }

  /* ===================================================================
     ⭐26.09.2026 (v20). Откуда взялось значение.

     У каждого значения в карточке три возможных происхождения:
       • написал клиент       — `{ kto: 'klient' }`, ставит вебхук при приёме заявки;
       • вписал владелец      — записи НЕТ вовсе. Это и есть «моё значение»;
       • дополнено из внешнего источника — `{ kto: 'dopolneno', otkuda, kogda }`.
     Оранжевым в карточке показывается ТОЛЬКО третье.

     ⛔Дополнение никогда не затирает то, что уже стоит в поле. Если значение занято
     и отличается — оно остаётся, а дополнение ложится рядом подсказкой
     (`podskazka`), и поставить его вместо своего может только владелец, руками.
     ⛔Без указанного источника дополнение не принимается вовсе: догадки и «похожие»
     фирмы в карточку не попадают.
     ⚠️Как только владелец правит поле руками, запись об источнике стирается —
     значение становится его собственным и перестаёт быть оранжевым.

     Пути (`put`) — те же имена, что у полей: `company`, `billing.<ключ>`, `links.<ключ>`. */
  const ISTOCHNIK_PUTI = () => ['company'].concat(BILLING.map((b) => `billing.${b.key}`), LINKS.map((l) => `links.${l.key}`));
  const ISTOCHNIK_PODPIS = Object.fromEntries([['company', 'Компания']]
    .concat(BILLING.map((b) => [`billing.${b.key}`, b.label]), LINKS.map((l) => [`links.${l.key}`, l.label])));

  function normalizeIstochnik(x) {
    const s = x && typeof x === 'object' ? x : {};
    const kto = s.kto === 'klient' || s.kto === 'dopolneno' ? s.kto : '';
    const r = {};
    if (kto) r.kto = kto;
    if (str(s.otkuda)) r.otkuda = str(s.otkuda);
    if (str(s.kogda)) r.kogda = str(s.kogda);
    const p = s.podskazka && typeof s.podskazka === 'object' ? s.podskazka : null;
    if (p && str(p.znachenie) && str(p.otkuda)) {
      r.podskazka = { znachenie: str(p.znachenie), otkuda: str(p.otkuda), kogda: str(p.kogda) };
    }
    return r.kto || r.podskazka ? r : null;
  }
  function normalizeIstochniki(x) {
    const src = x && typeof x === 'object' ? x : {};
    const out = {};
    const mozhno = new Set(ISTOCHNIK_PUTI());
    for (const put of Object.keys(src)) {
      if (!mozhno.has(put)) continue;                  // чужие пути не храним
      const z = normalizeIstochnik(src[put]);
      if (z) out[put] = z;
    }
    return out;
  }
  // значение по пути: company | billing.<ключ> | links.<ключ>
  function znachenieDlya(c, put) {
    if (put === 'company') return str(c.company);
    const [gruppa, klyuch] = String(put).split('.');
    if (gruppa === 'billing') return str((c.billing || {})[klyuch]);
    if (gruppa === 'links') return str((c.links || {})[klyuch]);
    return '';
  }
  const istochnikDlya = (c, put) => (c && c.istochniki ? c.istochniki[put] || null : null);
  const dopolneno = (c, put) => { const z = istochnikDlya(c, put); return Boolean(z && z.kto === 'dopolneno'); };

  /** Правка руками стирает запись об источнике: значение стало собственным. */
  function zabytIstochnik(id, put) {
    const c = state.clients.get(id);
    if (!c || !c.istochniki || !c.istochniki[put]) return;
    const next = { ...c.istochniki };
    delete next[put];
    patch(id, { istochniki: next });
    /* ⚠️Карточку целиком не перерисовываем: человек сейчас печатает в этом поле
       и потерял бы курсор. Снимаем метку точечно. */
    if (state.openId === id) snyatMetku(put);
  }
  function snyatMetku(put) {
    const body = $('#card-body');
    if (!body) return;
    const znak = body.querySelector(`.istochnik[data-put="${window.CSS && CSS.escape ? CSS.escape(put) : put}"]`);
    const obertka = znak && znak.closest('.f, .link-row, .cs-company-wrap');
    if (obertka) obertka.classList.remove('is-dop', 'is-podskazka');
    if (znak) znak.remove();
  }

  /** Дополнить карточку данными из внешнего источника.
      spisok: [{ put, znachenie, otkuda, kogda }]. Возвращает отчёт по каждому пути. */
  function dopolnit(id, spisok) {
    const c = state.clients.get(id);
    if (!c || !Array.isArray(spisok)) return { vstavleno: 0, podskazok: 0, propushcheno: 0, stroki: [] };
    const mozhno = new Set(ISTOCHNIK_PUTI());
    const ist = { ...(c.istochniki || {}) };
    const pole = { company: undefined, billing: { ...c.billing }, links: { ...c.links } };
    let vstavleno = 0; let podskazok = 0; let propushcheno = 0;
    const stroki = [];
    for (const zapis of spisok) {
      const put = str(zapis && zapis.put);
      const znachenie = str(zapis && zapis.znachenie).trim();
      const otkuda = str(zapis && zapis.otkuda).trim();
      const kogda = str(zapis && zapis.kogda).trim() || nowIso();
      // ⛔ без источника или без значения — не берём вовсе
      if (!mozhno.has(put) || !znachenie || !otkuda) { propushcheno += 1; stroki.push({ put, chto: 'пропущено' }); continue; }
      const bylo = znachenieDlya(c, put);
      if (bylo && bylo !== znachenie) {
        // ⛔ занято и расходится: своё оставляем, дополнение кладём подсказкой
        ist[put] = { ...(ist[put] || {}), podskazka: { znachenie, otkuda, kogda } };
        podskazok += 1; stroki.push({ put, chto: 'подсказка' });
        continue;
      }
      if (bylo === znachenie) { stroki.push({ put, chto: 'совпало' }); continue; }
      if (put === 'company') pole.company = znachenie;
      else {
        const [gruppa, klyuch] = put.split('.');
        pole[gruppa][klyuch] = znachenie;
      }
      ist[put] = { kto: 'dopolneno', otkuda, kogda };
      vstavleno += 1; stroki.push({ put, chto: 'вставлено' });
    }
    const changes = { istochniki: ist };
    if (pole.company !== undefined) changes.company = pole.company;
    changes.billing = pole.billing;
    changes.links = pole.links;
    patch(id, changes, { now: true });
    if (state.openId === id) renderCard();
    return { vstavleno, podskazok, propushcheno, stroki };
  }

  /** Поставить подсказку вместо своего значения — только по решению владельца. */
  function prinyatPodskazku(id, put) {
    const c = state.clients.get(id);
    const z = istochnikDlya(c, put);
    if (!c || !z || !z.podskazka) return false;
    const { znachenie, otkuda, kogda } = z.podskazka;
    const ist = { ...(c.istochniki || {}) };
    ist[put] = { kto: 'dopolneno', otkuda, kogda };
    const changes = { istochniki: ist };
    if (put === 'company') changes.company = znachenie;
    else {
      const [gruppa, klyuch] = put.split('.');
      changes[gruppa] = { ...c[gruppa], [klyuch]: znachenie };
    }
    patch(id, changes, { now: true });
    renderCard();
    return true;
  }

  function newDeal(fields = {}) {
    const t = nowIso();
    return normalizeDeal({ id: uid(), created_at: t, status_at: t, ...fields }, t);
  }

  function newClient(fields = {}) {
    const t = nowIso();
    return normalize({ id: uid(), created_at: t, updated_at: t, last_contact_at: t, ...fields });
  }

  /* Номер клиента для документов: один раз, когда у клиента появилась сделка.
     ⭐03.11.2026 (этап 2). Номер выдаёт база (счётчик next_customer_no, как у номеров документов):
     после удаления клиента его номер больше никому не достаётся. Хранилище без счётчика
     (версия в claude.ai) считает как раньше — максимум + 1, но с учётом корзины. */
  function nextCustomerNoLocal() {
    let max = CUSTOMER_NO_START - 1;
    for (const c of [...state.clients.values(), ...state.trash.values()]) {
      const n = parseInt(c.billing.customer_no, 10);
      if (Number.isFinite(n) && n > max) max = n;
    }
    return String(max + 1);
  }
  const assigningNo = new Set();
  // не вышло (нет связи) — пусто: номер появится при следующем открытии карточки
  async function takeCustomerNo() {
    if (!store || typeof store.nextCustomerNo !== 'function') return nextCustomerNoLocal();
    try { return String(await store.nextCustomerNo()); } catch (e) { console.warn('номер клиента', e); return ''; }
  }
  async function ensureCustomerNo(id) {
    const c = state.clients.get(id);
    if (!c || c.billing.customer_no || !c.deals.length || assigningNo.has(id)) return;
    assigningNo.add(id);
    try {
      const no = await takeCustomerNo();
      const fresh = state.clients.get(id);
      if (!fresh || fresh.billing.customer_no || !no) return;
      patch(id, { billing: { ...fresh.billing, customer_no: no } });
    } finally {
      assigningNo.delete(id);
    }
  }

  // первая версия CRM (таблицы companies/contacts/notes/events) -> клиенты
  function legacyToClients({ companies = [], contacts = [], notes = [], events = [] }) {
    const statusMap = { active: 'client', work: 'work', lost: 'lost' };
    return companies.map((co) => {
      const cts = contacts.filter((x) => x.company_id === co.id)
        .sort((a, b) => (a.position || 0) - (b.position || 0))
        .map((x) => ({ id: x.id, name: x.name || '', role: x.role || '', phone: x.phone || '', email: x.email || '', dm: Boolean(x.is_dm), main: Boolean(x.is_primary), channels: Array.isArray(x.channels) ? x.channels : [] }));
      const log = notes.filter((n) => n.company_id === co.id)
        .sort((a, b) => (a.created_at < b.created_at ? 1 : -1))
        .map((n) => ({ id: n.id, at: n.created_at, text: n.body || '' }));
      const ev = events.filter((e) => e.company_id === co.id && !e.done && e.starts_at)
        .sort((a, b) => (a.starts_at < b.starts_at ? -1 : 1))[0];
      return normalize({
        id: co.id,
        company: co.company || '',
        product: co.product || '',
        status: statusMap[co.status] || 'work',
        vip: Boolean(co.vip),
        lost_at: co.lost_at || null,
        returned_at: co.returned_at || null,
        created_at: co.created_at || nowIso(),
        updated_at: co.updated_at || nowIso(),
        status_at: co.updated_at || co.created_at || nowIso(),
        contacts: cts,
        log,
        next: ev ? { at: ev.starts_at, kind: ev.kind === 'meeting' ? 'meeting' : 'call' } : null,
      });
    });
  }

  /* { id сделки: { f: { поле: значение } } | { f, d: сделка целиком } | { del: true } }.
     d — только для сделки, которой в базе ещё не было: новой или пустой сделки клиента без сделок,
     которую приложение показывает само. Сделку, которая в базе была и которую в эту секунду удалили
     на другом устройстве, правка её поля не возвращает. */
  function dealPatchOf(snap, perDeal) {
    const out = {};
    const inDb = dealsInDb.get(snap.id) || new Set();
    for (const [did, o] of perDeal) {
      if (o.del) { if (inDb.has(did)) out[did] = { del: true }; continue; }
      const d = (snap.deals || []).find((x) => x.id === did);
      if (!d) continue;
      const f = {};
      for (const k of o.keys) f[k] = d[k] === undefined ? null : d[k];
      out[did] = !o.add && inDb.has(did) ? { f } : { f, d: clone(d) };
    }
    return out;
  }
  // { add: [записи, новые первыми], del: [id], upd: [записи] } — записи берём из отправляемой версии
  function logPatchOf(snap, o) {
    const log = snap.log || [];
    if (!o) return { add: [], del: [], upd: [] };
    return {
      add: log.filter((e) => o.add.has(e.id)).map(clone),
      del: Array.from(o.del),
      upd: log.filter((e) => o.upd.has(e.id)).map(clone),
    };
  }

  function noteSent(snap, keys, extra = null) {
    if (!keys || !keys.length) { lastSent.delete(snap.id); return; }
    const values = {};
    for (const k of keys) {
      // ушла разница: сверять потом надо отдельные поля сделок, а не списки (в них законно бывают чужие правки)
      if (k === 'deals' && extra && extra.deals) {
        for (const [did, p] of Object.entries(extra.deals)) for (const [fk, v] of Object.entries(p.f || {})) values[`deal:${did}:${fk}`] = JSON.stringify(v);
        continue;
      }
      if (k === 'log' && extra && extra.log) continue;
      // ⭐v27: время последнего контакта ставит каждая заметка; два устройства с заметками в одну
      // секунду — не столкновение правок, а «Данные обновил кто-то ещё» пугало зря
      if (k === 'last_contact_at') continue;
      values[k] = JSON.stringify(snap[k] === undefined ? null : snap[k]);
    }
    lastSent.set(snap.id, { at: Date.now(), values });
  }

  function overwritten(id, incoming) {
    const sent = lastSent.get(id);
    if (!sent) return false;
    if (Date.now() - sent.at > CLASH_WINDOW) { lastSent.delete(id); return false; }
    return Object.keys(sent.values).some((k) => {
      const m = /^deal:(.+?):(.+)$/.exec(k);
      if (m) {
        const d = (incoming.deals || []).find((x) => x.id === m[1]);
        return Boolean(d) && JSON.stringify(d[m[2]] === undefined ? null : d[m[2]]) !== sent.values[k];
      }
      return JSON.stringify(incoming[k] === undefined ? null : incoming[k]) !== sent.values[k];
    });
  }

  function onData(docs) {
    const incoming = new Map();
    const legacyIds = [];
    let clash = false;
    const trash = new Map();
    for (const d of docs) {
      if (!d || !d.id) continue;
      noteDealsInDb(d.id, d.deals);   // до normalize: пустую сделку клиента без сделок дорисовывает приложение, в базе её нет
      if (korbBusy.has(d.id)) continue;
      const c = normalize(d);
      // ⭐03.11.2026 (этап 2). В корзине — не на доске, не в поиске, не в «Перезвонить»
      if (c.trashed_at) { trash.set(d.id, c); continue; }
      incoming.set(d.id, c);
      if (c.__legacy) legacyIds.push(d.id);
    }
    for (const [id, d] of incoming) {
      if (deleting.has(id)) continue;
      const local = state.clients.get(id);
      /* ⭐05.11.2026. Нет несохранённых правок и ничего не летит — база права, время документа не сравниваем.
         Его ставит устройство по своим часам: запись с более ранним временем, дошедшая последней, или часы
         с разницей заставляли устройство отбрасывать всё из базы до перезагрузки.
         Пока своя правка в пути, документ пропускаем: flush() попросит его снова. */
      if (local && (dirty.has(id) || inflight.has(id))) { skippedBusy.add(id); continue; }
      if (overwritten(id, d)) { clash = true; lastSent.delete(id); }
      state.clients.set(id, d);
      logSeen(d);        // правки с другого устройства он записал сам — здесь их не дублируем
    }
    for (const id of Array.from(state.clients.keys())) {
      if (!incoming.has(id) && !dirty.has(id) && !inflight.has(id) && !creating.has(id) && !korbBusy.has(id)) { state.clients.delete(id); if (!trash.has(id)) logForget(id); }
    }
    for (const [id, c] of state.trash) if (korbBusy.has(id) && !trash.has(id)) trash.set(id, c);
    state.trash = trash;
    renderTrash();
    scheduleRender();
    if (clash) {
      toast('Данные обновил кто-то ещё');
      if (state.openId && $('#dlg-card').open) renderCard();   // в полях — свежее, а не набранное
    }
    syncOpenCard();
    for (const id of legacyIds) migrateDoc(id);
  }

  // переписать документ первой схемы под новую: полная замена, id сделки предсказуем
  async function migrateDoc(id) {
    if (migrating.has(id) || deleting.has(id) || dirty.has(id) || inflight.has(id)) return;
    const c = state.clients.get(id);
    if (!c || !c.__legacy) return;
    migrating.add(id);
    try {
      await store.save(clone(c), null);
    } catch {
      // не вышло — попробуем при следующей загрузке, данные в памяти уже новой схемы
    } finally {
      migrating.delete(id);
    }
  }

  function onStatus(mode, message) {
    const el = $('#sync');
    if (!el) return;
    el.className = `sync ${mode}`;
    el.title = mode === 'live' ? 'Синхронизация включена' : message || 'Нет связи';
  }

  // список объектов с уникальными id -> Map, иначе null (тогда разницу не считаем)
  const poId = (list) => {
    if (!Array.isArray(list)) return null;
    const m = new Map();
    for (const x of list) { if (!x || !x.id || m.has(x.id)) return null; m.set(x.id, x); }
    return m;
  };
  function trackDeals(id, before, after) {
    const a = poId(before); const b = poId(after);
    if (!a || !b) { dealsWhole.add(id); return; }
    const per = dealOps.get(id) || new Map();
    const op = (did) => { if (!per.has(did)) per.set(did, { keys: new Set(), add: false, del: false }); return per.get(did); };
    for (const [did, d] of b) {
      const old = a.get(did);
      if (!old) { const o = op(did); o.add = true; o.del = false; continue; }
      for (const k of new Set([...Object.keys(old), ...Object.keys(d)])) {
        if (k !== 'id' && JSON.stringify(old[k]) !== JSON.stringify(d[k])) op(did).keys.add(k);
      }
    }
    for (const did of a.keys()) {
      if (b.has(did)) continue;
      const o = op(did);
      if (o.add) per.delete(did);        // добавили и удалили до сохранения — базе ничего не нужно
      else { o.del = true; o.keys.clear(); }
    }
    dealOps.set(id, per);
  }
  function trackLog(id, before, after) {
    const a = poId(before); const b = poId(after);
    if (!a || !b) { logWhole.add(id); return; }
    const o = logOps.get(id) || { add: new Set(), del: new Set(), upd: new Set() };
    for (const [eid, e] of b) {
      if (!a.has(eid)) { o.add.add(eid); o.del.delete(eid); } else if (JSON.stringify(a.get(eid)) !== JSON.stringify(e)) o.upd.add(eid);
    }
    for (const eid of a.keys()) {
      if (b.has(eid)) continue;
      if (o.add.has(eid)) o.add.delete(eid); else { o.del.add(eid); o.upd.delete(eid); }
    }
    logOps.set(id, o);
  }

  function patch(id, changes, { now = false } = {}) {
    const c = state.clients.get(id);
    if (!c) return;
    if ('deals' in changes) trackDeals(id, c.deals, changes.deals);
    if ('log' in changes) trackLog(id, c.log, changes.log);
    Object.assign(c, changes);
    c.updated_at = nowIso();
    const keys = dirty.get(id) || new Set();
    Object.keys(changes).forEach((k) => keys.add(k));
    dirty.set(id, keys);
    scheduleRender();
    scheduleSave(id, now ? 0 : 500);
  }

  // правка одной сделки внутри клиента
  function patchDeal(clientId, dealId, changes, opts) {
    const c = state.clients.get(clientId);
    if (!c) return null;
    const deals = clone(c.deals);
    const d = deals.find((x) => x.id === dealId);
    if (!d) return null;
    Object.assign(d, typeof changes === 'function' ? changes(d, deals) || {} : changes);
    patch(clientId, { deals }, opts);      // разницу (поля, новые и удалённые сделки) считает patch()
    return d;
  }

  function scheduleSave(id, delay) {
    clearTimeout(saveTimers.get(id));
    saveTimers.set(id, setTimeout(() => flush(id), delay));
  }

  async function flush(id) {
    clearTimeout(saveTimers.get(id));
    saveTimers.delete(id);
    const c = state.clients.get(id);
    const keys = dirty.get(id);
    if (!c || !keys) return;
    dirty.delete(id);
    const perDeal = dealOps.get(id) || null;
    const whole = dealsWhole.has(id);
    const lOps = logOps.get(id) || null;
    const lWhole = logWhole.has(id);
    dealOps.delete(id); dealsWhole.delete(id); logOps.delete(id); logWhole.delete(id);
    const snap = clone(c);
    inflight.set(id, snap.updated_at);
    const isNew = creating.has(id);
    const logPrev = isNew ? null : logBase.get(id);
    try {
      const sentKeys = isNew ? null : Array.from(keys);
      // сделки и историю отдаём разницей; хранилище, которое так не умеет, пишет списки целиком
      let extra = null;
      if (!isNew && keys.has('deals') && !whole) extra = { deals: dealPatchOf(snap, perDeal || new Map()) };
      if (!isNew && keys.has('log') && !lWhole) extra = { ...(extra || {}), log: logPatchOf(snap, lOps) };
      // ⚠️ запоминаем ДО отправки: живая синхронизация успевает вернуть наш же
      // документ обратно раньше, чем придёт ответ, и мы приняли бы его за чужую правку
      noteSent(snap, sentKeys, extra);
      await store.save(snap, sentKeys, extra);
      creating.delete(id);
      // теперь эти сделки в базе: при списке целиком — все, при правке полей — отправленные
      if (extra && extra.deals) noteDealsInDb(id, Object.entries(extra.deals).filter(([, p]) => !p.del).map(([x]) => ({ id: x })));
      else if (!sentKeys || sentKeys.includes('deals')) noteDealsInDb(id, snap.deals);
      logSaved(snap, logPrev);   // в историю уходит после сохранения и не ждётся
    } catch (err) {
      lastSent.delete(id);          // не сохранилось — что в базе, мы не знаем
      const again = dirty.get(id) || new Set();
      keys.forEach((k) => again.add(k));
      dirty.set(id, again);
      // не ушло — вернуть разницу на место (поверх того, что успели наработать за это время)
      if (whole) dealsWhole.add(id);
      if (lWhole) logWhole.add(id);
      if (perDeal) {
        const per = dealOps.get(id) || new Map();
        for (const [did, o] of perDeal) {
          const cur = per.get(did);
          if (!cur) { per.set(did, o); continue; }
          o.keys.forEach((k) => cur.keys.add(k));
          cur.add = cur.add || o.add;
        }
        dealOps.set(id, per);
      }
      if (lOps) {
        const cur = logOps.get(id) || { add: new Set(), del: new Set(), upd: new Set() };
        for (const k of ['add', 'del', 'upd']) lOps[k].forEach((x) => cur[k].add(x));
        logOps.set(id, cur);
      }
      toast('Не сохранилось: ' + err.message + '. Повторю через несколько секунд.', 'err');
      scheduleSave(id, 5000);
    } finally {
      if (inflight.get(id) === snap.updated_at) inflight.delete(id);
      if (skippedBusy.has(id) && !dirty.has(id) && !inflight.has(id)) { skippedBusy.delete(id); if (store && store.again) store.again(); else if (store && store.refresh) store.refresh(); }
    }
  }

  const flushAll = () => Array.from(dirty.keys()).forEach((id) => flush(id));

  async function createClient(fields) {
    const c = newClient(fields);
    state.clients.set(c.id, c);
    creating.add(c.id);
    dirty.set(c.id, new Set(Object.keys(c)));
    scheduleRender();
    // номер — до первой записи: карточка уходит в базу сразу с ним, без лишней правки и строки в истории
    if (!c.billing.customer_no && c.deals.length) {
      assigningNo.add(c.id);
      try {
        const no = await takeCustomerNo();
        if (no && !c.billing.customer_no) c.billing = { ...c.billing, customer_no: no };
      } finally {
        assigningNo.delete(c.id);
      }
    }
    await flush(c.id);
    ensureCustomerNo(c.id);      // счётчик не ответил — попробуем ещё раз
    return c;
  }

  /* ⭐03.11.2026 (этап 2). «Удалить клиента» — не навсегда, а в корзину на 30 дней:
     в карточку ставится пометка trashed_at. 10 секунд в подсказке есть «Вернуть», дальше —
     настройки → «Корзина». Через 30 дней база удаляет карточку сама вместе с её строками
     в истории изменений (9_korzina.sql). */
  async function deleteClient(id) {
    const c = state.clients.get(id);
    if (!c) return;
    if (dirty.has(id)) await flush(id);
    const cur = state.clients.get(id) || c;
    const t = nowIso();
    const snap = { ...clone(cur), trashed_at: t, updated_at: t };
    korbBusy.add(id);
    state.clients.delete(id);
    state.trash.set(id, snap);
    dirty.delete(id);
    clearTimeout(saveTimers.get(id));
    scheduleRender();
    try {
      await store.save(snap, ['trashed_at']);
      pushLog(snap, ['клиент в корзине'], 'delete');
      lastSent.delete(id);
      renderTrash();
      toast(`«${cur.company || 'Клиент'}» в корзине`, '', { label: 'Вернуть', fn: () => restoreClient(id) }, 10000);
    } catch (err) {
      state.trash.delete(id);
      state.clients.set(id, cur);
      scheduleRender();
      toast('Не удалилось: ' + err.message, 'err');
    } finally {
      setTimeout(() => korbBusy.delete(id), 4000);
    }
  }

  async function restoreClient(id) {
    const c = state.trash.get(id);
    if (!c) return;
    const t = nowIso();
    const back = { ...clone(c), trashed_at: null, updated_at: t };
    korbBusy.add(id);
    state.trash.delete(id);
    state.clients.set(id, back);
    scheduleRender();
    renderTrash();
    try {
      await store.save(back, ['trashed_at']);
      pushLog(back, ['клиент возвращён из корзины']);
      toast(`«${back.company || 'Клиент'}» вернулся на доску`);
    } catch (err) {
      state.clients.delete(id);
      state.trash.set(id, c);
      scheduleRender();
      renderTrash();
      toast('Не вернулся: ' + err.message, 'err');
    } finally {
      setTimeout(() => korbBusy.delete(id), 4000);
    }
  }

  function addDeal(clientId, fields = {}) {
    const c = state.clients.get(clientId);
    if (!c) return null;
    const d = newDeal(fields);
    const deals = [...clone(c.deals), d];
    patch(clientId, { deals }, { now: true });
    ensureCustomerNo(clientId);
    return d;
  }

  function setDealStatus(clientId, dealId, status, extra = {}) {
    const c = state.clients.get(clientId);
    const d = c && c.deals.find((x) => x.id === dealId);
    if (!c || !d) return;
    if (d.status === status && !Object.keys(extra).length) { scheduleRender(); return; }
    const wasLost = d.status === 'lost';
    const t = nowIso();
    const changes = { status, status_at: t, closed_at: CLOSED.includes(status) ? t : null, ...extra };
    if (wasLost && status !== 'lost') changes.lost_at = null;
    patchDeal(clientId, dealId, changes, { now: true });
    if (wasLost && status !== 'lost') {
      const fresh = state.clients.get(clientId);
      patch(clientId, { log: [{ id: uid(), at: t, text: `«${dealTitle(d)}»: вернули из минуса в «${TITLE[status]}».` }, ...fresh.log] }, { now: true });
    }
  }

  function markLost(clientId, dealId, reason) {
    const c = state.clients.get(clientId);
    const d = c && c.deals.find((x) => x.id === dealId);
    if (!c || !d) return;
    const t = nowIso();
    patchDeal(clientId, dealId, { status: 'lost', status_at: t, closed_at: t, lost_at: t, lost_reason: reason, next: null }, { now: true });
    const fresh = state.clients.get(clientId);
    patch(clientId, { log: [{ id: uid(), at: t, text: `«${dealTitle(d)}» в минус. Причина: ${reason || 'не указана'}` }, ...fresh.log] }, { now: true });
    toast(`«${c.company || 'Клиент'}» в минусе. Вернётся в работу через 3 месяца.`);
  }

  async function checkReturns() {
    const due = [];
    for (const c of state.clients.values()) {
      for (const d of c.deals) {
        if (d.status === 'lost' && d.lost_at && addMonths(d.lost_at, RETURN_MONTHS).getTime() <= Date.now()) due.push({ c, d });
      }
    }
    if (!due.length || !(await store.lock('return-lost'))) return;
    for (const { c, d } of due) {
      const fresh = state.clients.get(c.id);
      const fd = fresh && fresh.deals.find((x) => x.id === d.id);
      if (!fd || fd.status !== 'lost') continue;
      const t = nowIso();
      patchDeal(c.id, d.id, { status: 'work', status_at: t, closed_at: null, returned_at: t, lost_at: null }, { now: true });
      const after = state.clients.get(c.id);
      patch(c.id, { log: [{ id: uid(), at: t, text: `«${dealTitle(fd)}»: прошло 3 месяца после минуса${fd.lost_reason ? ` (причина: ${fd.lost_reason})` : ''}. Вернули в работу, пробуем ещё раз.` }, ...after.log] }, { now: true });
    }
    toast(`Вернулись в работу через 3 месяца: ${due.length}`);
  }

  /* ===================================================================
     Сделки: какие видно на доске
     =================================================================== */
  const dealOf = (c, dealId) => (c ? c.deals.find((x) => x.id === dealId) || null : null);
  const openDeals = (c) => c.deals.filter(isOpen);
  const dealTime = (d) => Date.parse(d.closed_at || d.status_at || d.created_at || 0) || 0;
  const lastClosed = (c) => c.deals.filter(isClosed).sort((a, b) => dealTime(a) - dealTime(b)).slice(-1)[0] || null;

  // На доске: каждая открытая сделка — своя карточка, плюс последняя покупка.
  // Клиент, который уже купил, остаётся в «Клиентах», даже когда с ним идёт новый разговор,
  // а старые закрытые сделки доску не засоряют — они видны в карточке, в «Покупках».
  // Минус показываем, только если у клиента больше ничего нет: ни открытой сделки, ни покупки.
  // Иначе одна компания висела бы сразу в «Минусе» и в «В работе».
  /* Дорисованная сделка, в которую никто ничего не вписал. Проверяем не только метку:
     стоит владельцу заполнить хоть что-то — и это уже обычная сделка, ей место на доске. */
  function sdelkaPustaya(d) {
    return !!d && d.auto === true && d.status === 'work'
      && !str(d.title) && !str(d.product) && !str(d.agreed) && !str(d.invoice_no)
      && !Number.isFinite(d.amount) && !(d.items || []).length && !(d.docs || []).length && !d.next;
  }

  function boardDeals(c) {
    if (c.deals.length === 1 && sdelkaPustaya(c.deals[0])) return [];
    const open = openDeals(c);
    const bought = c.deals.filter((d) => d.status === 'client').sort((a, b) => dealTime(a) - dealTime(b)).slice(-1);
    if (open.length || bought.length) return [...open, ...bought];
    return c.deals.filter((d) => d.status === 'lost').sort((a, b) => dealTime(a) - dealTime(b)).slice(-1);
  }
  // сделка, с которой работает переключатель колонок в шапке карточки
  function activeDeal(c) {
    const open = openDeals(c);
    if (open.length) return open[0];
    return lastClosed(c) || c.deals[0] || null;
  }
  const purchases = (c) => c.deals.filter((d) => d.status === 'client').sort((a, b) => dealTime(b) - dealTime(a));
  /* ⚠️22.09.2026: itemsKind() (подпись «брутто/нетто» к строке «Итого …») убрана.
     Самой строки «Итого …» под позициями больше нет — с 21.09 там стоят
     «Нетто / НДС 19 % / Брутто», и вид налога виден из них. */

  /* ⭐ЧАСТЬ 3. Пометка «брутто / нетто» у позиции решает ровно одно:
     как понимать вписанную цену — в ней уже есть НДС 19 % или его надо начислить сверху.
     Ставка всегда 19 %, сделки без НДС переключатель не делает и никогда не делал.

     До 21.09.2026 в карточке сделки не было НИ ОДНОЙ цифры, которая от этой пометки
     меняется: «Итого» было простой суммой вписанных цен. Менялась только надпись
     на самой таблетке и слово «брутто/нетто» после итога — оттого на телефоне и казалось,
     что переключатель не работает. В документах он работал всегда.

     ⚠️Шаги счёта повторяют docs.js (totals) слово в слово: цена позиции округляется
     до центов, строка = цена × количество (тоже до центов), НДС берётся от СУММЫ нетто.
     Другой порядок округлений дал бы в карточке и в Angebot разные центы. */
  /* Одна строка позиции: нетто и НДС.
     ⭐22.09.2026. НДС у позиции с пометкой «брутто» берётся ОТ БРУТТО, а не от нетто —
     так же, как его считает магазин. Иначе 12 480,50 € из каталога превращались бы
     в 10 487,82 нетто + 1 992,69 НДС = 12 480,51: лишняя копейка, которой нет ни в
     магазине, ни в оплате. Обратно из нетто эта цена не собирается вовсе — ни одно
     нетто с двумя знаками не даёт ровно 12 480,50. */
  function strokaVat(it) {
    const qty = Number(it.qty) > 0 ? Number(it.qty) : 1;
    // опорная цена (брутто): своя вписанная, иначе каталожная из магазина
    const baza = Number.isFinite(it.price)
      ? (Number.isFinite(it.base) ? it.base : (it.gross ? r2(it.price) : null))
      : (Number.isFinite(it.list_price) ? it.list_price : null);
    if (baza !== null) {
      const brutto = r2(r2(baza) * qty);
      const net = r2(netIzBrutto(baza) * qty);
      return { net, vat: r2(brutto - net) };
    }
    // позиция в нетто, сохранённая до 22.09.2026: НДС начисляется сверху, как и раньше
    const p = itemPrice(it);
    if (!Number.isFinite(p)) return null;
    const net = r2(r2(p) * qty);
    return { net, vat: r2(net * VAT_STAVKA) };
  }
  // опора для позиции, у которой её ещё нет: цена в нынешнем понимании, переведённая в брутто
  const oporaIz = (it) => (Number.isFinite(it.base) ? it.base
    : Number.isFinite(it.price) ? (it.gross ? r2(it.price) : bruttoIzNet(it.price)) : null);
  function itemsVat(d) {
    let net = 0;
    let vat = 0;
    let est = false;
    for (const it of d.items) {
      const r = strokaVat(it);
      if (!r) continue;
      est = true;
      net += r.net;
      vat += r.vat;
    }
    if (!est) return null;
    net = r2(net);
    vat = r2(vat);
    return { net, vat, total: r2(net + vat) };
  }

  /* ===================================================================
     Поиск и сортировка
     =================================================================== */
  const mainContact = (c) => c.contacts.find((x) => x.main) || c.contacts[0] || null;
  const clientName = (c) => c.company || (mainContact(c) || {}).name || (mainContact(c) || {}).phone || 'Без названия';
  const nextTs = (d) => (d.next && d.next.at ? Date.parse(d.next.at) : Infinity);
  const cmp = (a, b) => (a === b ? 0 : a < b ? -1 : 1);

  // сортируются карточки: пара клиент+сделка
  function sortFor(status) {
    const byNext = (a, b) => { const x = nextTs(a.d) - nextTs(b.d); return Number.isNaN(x) ? 0 : x; };
    const vip = (a, b) => (b.c.vip - a.c.vip);
    if (status === 'lost') return (a, b) => cmp(b.d.lost_at || b.d.status_at || '', a.d.lost_at || a.d.status_at || '');
    if (status === 'client') return (a, b) => vip(a, b) || cmp(b.d.closed_at || b.c.updated_at || '', a.d.closed_at || a.c.updated_at || '');
    if (status === 'wait') return (a, b) => vip(a, b) || byNext(a, b) || cmp(a.d.status_at || '', b.d.status_at || '');
    return (a, b) => vip(a, b) || byNext(a, b) || cmp(b.c.updated_at || '', a.c.updated_at || '');
  }

  // ⭐03.11.2026 (этап 2). Поиск без учёта регистра и написания: ü = ue, ö = oe, ä = ae, ß = ss
  const fold = (v) => String(v || '').toLowerCase().replace(/ß/g, 'ss').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue');
  function matches(c, q) {
    const qd = digits(q);
    if (qd.length >= 3 && c.contacts.some((x) => digits(x.phone).includes(qd))) return true;
    const hay = [c.company, c.about, c.billing.company_legal, c.billing.customer_no, c.billing.ust_id, c.billing.tax_no, c.billing.city,
      ...c.orders.map((o) => o.number),
      ...c.deals.flatMap((d) => [d.title, d.product, d.invoice_no, d.agreed, d.lost_reason, ...d.items.map((it) => it.name)]),
      ...c.contacts.flatMap((x) => [x.name, x.role, x.email, x.phone]),
      ...c.log.map((e) => e.text)].join(' ');
    const where = fold(hay);
    return fold(q).split(/\s+/).filter(Boolean).every((w) => where.includes(w));
  }

  /* ===================================================================
     Доска
     =================================================================== */
  let renderQueued = false;
  function scheduleRender() {
    if (renderQueued) return;
    renderQueued = true;
    requestAnimationFrame(() => {
      renderQueued = false;
      if (document.body.classList.contains('dragging')) { setTimeout(scheduleRender, 300); return; }
      renderBoard();
      renderAgenda();
    });
  }

  function dueInfo(next) {
    const d = new Date(next.at);
    const today = dayKey(new Date());
    const k = dayKey(d);
    const t = timeStr(d);
    if (d.getTime() < Date.now()) return { cls: 'is-overdue', label: k === today ? `Просрочен ${t}` : `Просрочен ${shortDate(d)}` };
    if (k === today) return { cls: 'is-today', label: `Сегодня ${t}` };
    if (k === addDaysKey(today, 1)) return { cls: '', label: `Завтра ${t}` };
    return { cls: '', label: `${shortDate(d)} ${t}` };
  }

  // Одна сделка = одна карточка. Когда у клиента на доске больше одной карточки,
  // подписываем номер сделки и её название: это не дубль компании, а разные сделки.
  /* Кнопки связи на карточке доски. Значки мессенджеров показываем только там,
     где они могут быть: у городского номера их нет вовсе, у мобильного есть,
     а пометка, поставленная руками, главнее типа номера. Звонок и почта — по
     наличию номера и адреса. Порядок всегда один: WhatsApp, Telegram, почта, телефон. */
  function waysHTML(c) {
    const m = mainContact(c);
    if (!m) return '';
    const wa = pokazatMess(m, 'wa') ? waDigits(m.phone) : '';
    const tg = pokazatMess(m, 'tg') ? waDigits(m.phone) : '';
    const mail = str(m.email).trim();
    const phone = str(m.phone).trim();
    const komu = ` data-client="${esc(c.id)}" data-ct="${esc(m.id)}"`;
    const out = [];
    if (wa) out.push(`<a class="way way-wa" href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener noreferrer" data-act="way" data-way="wa"${komu} aria-label="Написать в WhatsApp" title="WhatsApp">${ICON.wa}</a>`);
    if (tg) out.push(`<a class="way way-tg" href="https://t.me/+${esc(tg)}" target="_blank" rel="noopener noreferrer" data-act="way" data-way="tg"${komu} aria-label="Написать в Telegram" title="Telegram">${ICON.tg}</a>`);
    if (mail) out.push(`<button type="button" class="way way-mail" data-act="way" data-way="mail" data-value="${esc(mail)}" aria-label="Скопировать почту ${esc(mail)}" title="Скопировать почту">${ICON.mail}</button>`);
    if (phone) out.push(`<button type="button" class="way way-call" data-act="way" data-way="phone" data-value="${esc(phone)}" aria-label="Телефон ${esc(phone)}" title="Позвонить или скопировать номер">${ICON.phone}</button>`);
    return out.length ? `<div class="card-ways">${out.join('')}</div>` : '';
  }

  /* Деньги сделки: вписанная руками сумма главнее, пусто — итог позиций.
     Одно правило и для карточки, и для итога колонки, чтобы цифры не расходились.
     ⭐22.09.2026: берём брутто из itemsVat, а не голую сумму вписанных чисел. Раньше
     позиции в разных пометках складывались как есть — нетто с брутто, — и «из позиций»
     ставило в сделку сумму, которой нет ни в одном документе. */
  const itemsSum = (d) => { const t = itemsVat(d); return t ? t.total : 0; };
  const dealMoney = (d) => (Number.isFinite(d.amount) ? d.amount : itemsSum(d));
  function cardSum(d) {
    if (Number.isFinite(d.amount)) return fmtMoney(d.amount);
    const s = itemsSum(d);
    return s ? fmtMoney(s) : '';
  }

  // Когда завели клиента: коротко и приглушённо, это справка, а не заголовок
  function bornShort(iso) {
    if (!iso) return '';
    const at = new Date(iso);
    if (Number.isNaN(at.getTime())) return '';
    const key = dayKey(at);
    const today = dayKey(new Date());
    if (key === today) return 'сегодня';
    if (key === addDaysKey(today, -1)) return 'вчера';
    const p = tzParts(at);
    const nowY = tzParts(new Date()).y;
    return p.y === nowY ? shortDate(at) : `${shortDate(at)} ${p.y}`;
  }

  function cardHTML({ c, d, multi, no, of }) {
    const main = mainContact(c);
    const due = d.next ? dueInfo(d.next) : null;
    const title = clientName(c);
    const recentReturn = d.returned_at && d.status === 'work' && Date.now() - Date.parse(d.returned_at) < 14 * 86400000;
    const line = str(d.product).trim();
    return `<article class="card${c.vip ? ' is-vip' : ''}${multi ? ' is-multi' : ''}" data-id="${esc(c.id)}" data-deal="${esc(d.id)}" tabindex="0">
  <p class="card-born">${esc(bornShort(c.created_at))}</p>
  <div class="card-top">
    <button type="button" class="vip${c.vip ? ' on' : ''}" data-act="vip" aria-pressed="${c.vip}" aria-label="VIP клиент">${ICON.star}</button>
    <h3 class="card-co">${esc(title)}</h3>
    ${cardSum(d) ? `<span class="card-sum">${esc(cardSum(d))}</span>` : ''}
  </div>
  ${multi ? `<p class="card-deal"><i class="card-dealmark" aria-hidden="true"></i>Сделка ${no} из ${of} · ${esc(dealTitle(d))}</p>` : ''}
  ${line ? `<p class="card-product">${esc(line)}</p>` : (multi ? '' : `<p class="card-product">${esc(dealTitle(d))}</p>`)}
  ${d.agreed ? `<p class="card-agreed">${esc(d.agreed)}</p>` : ''}
  <div class="card-foot">
    ${due ? `<span class="due ${due.cls}">${d.next.kind === 'meeting' ? ICON.meet : ICON.phone}${esc(due.label)}</span>` : ''}
    ${d.status === 'wait' ? `<span class="waiting">Ждём ${esc(daysSince(d.status_at))}</span>` : ''}
    ${recentReturn ? '<span class="badge-back">Вернулся из минуса</span>' : ''}
    ${d.invoice_no ? `<span class="num">Счёт ${esc(d.invoice_no)}</span>` : ''}
    ${main && main.name && main.name !== title ? `<span class="card-person">${esc(main.name)}</span>` : ''}
    ${waysHTML(c)}
  </div>
</article>`;
  }

  function lostRowHTML({ c, d, multi }) {
    return `<article class="lost-row${multi ? ' is-multi' : ''}" data-id="${esc(c.id)}" data-deal="${esc(d.id)}" tabindex="0">
  <b>${esc(clientName(c))}</b>
  <time>${d.lost_at ? esc(shortDate(new Date(d.lost_at))) : ''}</time>
  <span>${esc(d.lost_reason || 'Причина не указана')}${multi ? ` · ${esc(dealTitle(d))}` : ''}</span>
</article>`;
  }

  /* ⭐Клиент без единой сделки. Раньше его на доске не было вовсе: колонки строятся
     из сделок, и поиск в шапке фильтрует внутри той же отрисовки — такого человека
     нельзя было ни увидеть, ни найти. Появились они с возвратами: форма Rücksendung
     заводит карточку с записью в историю, но сделку не создаёт, это не лид.
     Показываем отдельной строкой в «Клиентах». Вид намеренно другой, не карточка
     сделки: тут нечего двигать между колонками, и Sortable её не берёт —
     он ограничен селектором '.card, .lost-row'. */
  function noDealRowHTML({ c }) {
    const main = mainContact(c);
    const kogda = c.last_contact_at ? shortDate(new Date(c.last_contact_at)) : '';
    const kontakt = str(main && (main.phone || main.email)).trim();
    return `<article class="nodeal-row" data-id="${esc(c.id)}" tabindex="0">
  <b>${esc(clientName(c))}</b>
  <time>${esc(kogda)}</time>
  <span>Без сделок${kontakt ? ` \u00b7 ${esc(kontakt)}` : ''}</span>
</article>`;
  }

  /* Доска обновляется без мигания: карточки не пересоздаются, а переиспользуются.
     Новая появляется мягко, исчезающая уходит и только потом убирается из разметки.
     Пересборка innerHTML целиком заодно рвала бы перетаскивание и сбивала прокрутку. */
  // ⚠️У строки клиента без сделок нет d — ключ всё равно обязан быть своим и постоянным.
  const cardKey = (x) => `${x.c.id}:${x.d ? x.d.id : 'bez-sdelki'}`;
  const partsBox = document.createElement('div');
  // системная настройка «уменьшить движение»: тогда анимаций нет вовсе,
  // и событие animationend не придёт — везде есть запасной таймер
  const MQ_CALM = window.matchMedia('(prefers-reduced-motion: reduce)');

  function leaveCard(el) {
    if (el.dataset.leaving === '1') return;
    el.dataset.leaving = '1';
    el.classList.add('is-leave');
    el.removeAttribute('data-key');
    const done = () => el.remove();
    el.addEventListener('animationend', done, { once: true });
    setTimeout(done, 400);
  }

  function patchList(list, rows, render) {
    const have = new Map();
    for (const el of Array.from(list.children)) {
      if (el.dataset.leaving === '1') { el.remove(); continue; }
      have.set(el.dataset.key, el);
    }
    let prev = null;
    for (const row of rows) {
      const key = cardKey(row);
      const html = render(row);
      let el = have.get(key);
      if (el) {
        have.delete(key);
        if (el.dataset.html !== html) {
          partsBox.innerHTML = html;
          const fresh = partsBox.firstElementChild;
          for (const a of Array.from(el.attributes)) {
            if (a.name !== 'data-html' && a.name !== 'data-key' && !fresh.hasAttribute(a.name)) el.removeAttribute(a.name);
          }
          for (const a of Array.from(fresh.attributes)) {
            if (el.getAttribute(a.name) !== a.value) el.setAttribute(a.name, a.value);
          }
          el.innerHTML = fresh.innerHTML;
        }
      } else {
        partsBox.innerHTML = html;
        el = partsBox.firstElementChild;
        el.classList.add('is-enter');
        const off = () => el.classList.remove('is-enter');
        el.addEventListener('animationend', off, { once: true });
        setTimeout(off, 400);
      }
      el.dataset.key = key;
      el.dataset.html = html;
      const at = prev ? prev.nextSibling : list.firstChild;
      if (at !== el) list.insertBefore(el, at);
      prev = el;
    }
    for (const el of have.values()) leaveCard(el);
  }

  function renderBoard() {
    closeAsk();
    const q = state.search.trim();
    const groups = { work: [], wait: [], client: [], lost: [] };
    for (const c of state.clients.values()) {
      if (q && !matches(c, q)) continue;
      const rows = boardDeals(c);
      if (!rows.length) { groups.client.push({ c, d: null }); continue; }
      const multi = rows.length > 1;
      for (const d of rows) groups[d.status].push({ c, d, multi, no: c.deals.indexOf(d) + 1, of: c.deals.length });
    }
    for (const s of STATUS_KEYS) {
      groups[s].sort(sortFor(s));
      const list = $(`.col-list[data-status="${s}"]`);
      patchList(list, groups[s], s === 'lost' ? lostRowHTML : (row) => (row.d ? cardHTML(row) : noDealRowHTML(row)));
      list.dataset.empty = q ? 'Ничего не найдено' : list.dataset.emptyDefault;
      $$(`[data-count="${s}"]`).forEach((el) => { el.textContent = groups[s].length; });
      const sumEl = $(`[data-sum="${s}"]`);
      if (sumEl) {
        // ⚠️У строки клиента без сделок d нет — в сумму колонки ей нечего дать.
        const sum = groups[s].reduce((acc, x) => acc + (x.d ? dealMoney(x.d) : 0), 0);
        sumEl.textContent = sum ? fmtMoney(Math.round(sum)) : '';
      }
    }
    if (q && MQ_PHONE.matches && !groups[state.tab].length) {
      const first = STATUS_KEYS.find((s) => groups[s].length);
      if (first) setTab(first, false);
    }
  }

  function renderAgenda() {
    const el = $('#agenda');
    const now = Date.now();
    const today = dayKey(new Date());
    const tomorrow = addDaysKey(today, 1);
    const items = [];
    for (const c of state.clients.values()) {
      for (const d of c.deals) {
        if (d.next && d.status !== 'lost') items.push({ c, d, at: new Date(d.next.at) });
      }
    }
    items.sort((a, b) => a.at - b.at);
    const overdue = items.filter((x) => x.at.getTime() < now);
    const todays = items.filter((x) => x.at.getTime() >= now && dayKey(x.at) === today);
    const tomorrows = items.filter((x) => dayKey(x.at) === tomorrow);
    if (!overdue.length && !todays.length && !tomorrows.length) { el.innerHTML = ''; return; }
    const chip = (x, cls, label) => `<button type="button" class="task ${cls}" data-open="${esc(x.c.id)}" data-deal="${esc(x.d.id)}"><i class="dot"></i><time>${esc(label)}</time><span>${esc(clientName(x.c))}</span></button>`;
    let html = '<span class="agenda-title">Перезвонить</span>';
    html += overdue.map((x) => chip(x, 'is-overdue', dayKey(x.at) === today ? timeStr(x.at) : `${shortDate(x.at)} ${timeStr(x.at)}`)).join('');
    html += todays.map((x) => chip(x, 'is-today', timeStr(x.at))).join('');
    if (tomorrows.length) html += '<span class="agenda-sep">Завтра</span>' + tomorrows.map((x) => chip(x, '', timeStr(x.at))).join('');
    el.innerHTML = html;
  }

  function swapColumns() {
    if (MQ_CALM.matches) return;
    $$('.board .col').forEach((col) => {
      if (!col.offsetParent && col.offsetWidth === 0) return;     // скрытая колонка не мигает зря
      col.classList.remove('is-swap');
      void col.offsetWidth;
      col.classList.add('is-swap');
      col.addEventListener('animationend', () => col.classList.remove('is-swap'), { once: true });
    });
  }

  function setTab(tab, remember = true) {
    const same = state.tab === tab;
    state.tab = tab;
    $('#board').dataset.tab = tab;
    const pair = MQ_TABLET.matches ? (tab === 'work' || tab === 'wait' ? ['work', 'wait'] : ['client', 'lost']) : [tab];
    $$('#tabs button').forEach((b) => b.classList.toggle('on', pair.includes(b.dataset.tab)));
    if (remember) { try { localStorage.setItem(TAB_KEY, tab); } catch {} }
    if (!same && (MQ_PHONE.matches || MQ_TABLET.matches)) swapColumns();
  }

  let justDragged = 0;
  /* Нажатие на кнопку связи: ссылки уходят сами, почта и номер копируются,
     у телефона спрашиваем прямо на карточке — звонить или скопировать. */
  let askEl = null;
  const closeAsk = () => { if (askEl) { askEl.remove(); askEl = null; } };

  function flashWay(el) {
    if (!el) return;
    el.classList.remove('is-flash');
    void el.offsetWidth;            // перезапуск анимации при быстрых нажатиях подряд
    el.classList.add('is-flash');
    setTimeout(() => el.classList.remove('is-flash'), 700);
  }

  async function copyText(text, okMsg) {
    const value = str(text).trim();
    if (!value) return false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        toast(okMsg);
        return true;
      }
    } catch {}
    try {
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      toast(ok ? okMsg : value, ok ? '' : 'err');
      return ok;
    } catch { toast(value, 'err'); return false; }
  }

  function askPhone(btn) {
    const phone = btn.dataset.value;
    const wasOpen = askEl && askEl.dataset.for === phone && btn.parentNode.contains(askEl);
    closeAsk();
    if (wasOpen) return;            // повторное нажатие закрывает
    const box = document.createElement('div');
    box.className = 'way-ask';
    box.dataset.for = phone;
    box.innerHTML = `<span class="way-ask-num">${esc(phone)}</span>
<a class="way-ask-btn" href="tel:${esc(telHref(phone))}" data-act="way" data-way="call">Позвонить</a>
<button type="button" class="way-ask-btn" data-act="way" data-way="copy" data-value="${esc(phone)}">Копировать</button>`;
    btn.parentNode.appendChild(box);
    askEl = box;
    placeAsk(box, btn);
  }

  /* Подсказка по умолчанию раскрывается вверх, но у верхней карточки места сверху нет:
     колонка прокручиваемая и просто срезает подсказку вместе с номером. Поэтому смотрим,
     где места больше, и при нужде открываем вниз. Ширину держим по карточке, чтобы
     подсказка не вылезала влево за её край. */
  function placeAsk(box, btn) {
    const card = btn.closest('.card');
    if (card) {
      const limit = Math.min(260, Math.round(card.getBoundingClientRect().width) - 8, window.innerWidth - 24);
      box.style.maxWidth = `${Math.max(150, limit)}px`;
    }
    const clip = btn.closest('.col-list');
    if (!clip) return;
    const c = clip.getBoundingClientRect();
    const b = btn.getBoundingClientRect();
    const need = box.getBoundingClientRect().height + 6;
    const up = b.top - c.top;
    const down = c.bottom - b.bottom;
    if (up < need && down > up) box.classList.add('is-below');
    // карточка может быть наполовину за краем прокрутки — тогда подгоняем колонку,
    // чтобы подсказка была видна целиком, а не куском
    const fit = box.getBoundingClientRect();
    if (fit.height + 8 > c.height) return;
    const over = fit.bottom - (c.bottom - 4);
    const under = (c.top + 4) - fit.top;
    if (over > 0) clip.scrollTop += over;
    else if (under > 0) clip.scrollTop -= under;
  }

  function onWay(btn, e) {
    flashWay(btn);
    const way = btn.dataset.way;
    if (way === 'wa' || way === 'tg') return;                 // ссылка откроется сама
    if (way === 'call') { setTimeout(closeAsk, 0); return; }  // tel: тоже ссылка, не мешаем
    e.preventDefault();
    if (way === 'mail') { copyText(btn.dataset.value, 'Почта скопирована'); closeAsk(); return; }
    if (way === 'copy') { copyText(btn.dataset.value, 'Номер скопирован'); closeAsk(); return; }
    if (way === 'phone') askPhone(btn);
  }

  /* ⭐Подсказка после первого разговора. Владелец нажал значок WhatsApp или
     Telegram, ушёл в мессенджер и вернулся — один раз спрашиваем, есть ли у
     номера этот мессенджер; ответ ставит пометку. Спрашиваем, только когда стоит
     «не знаю», и только один раз на контакт: «потом» тоже считается ответом,
     переключатель в карточке никуда не девается.
     ⚠️ Замысел храним в этом устройстве: приложение могло уйти из памяти, пока
     владелец писал в мессенджере, и вернуться уже перезапуском. */
  const SPROS_KEY = 'exded-crm-sprosit';
  const SPROS_SROK = 6 * 60 * 60 * 1000;      // ушёл на полдня — спрашивать поздно
  let sprosCtx = null;
  const sprosRead = () => { try { return JSON.parse(localStorage.getItem(SPROS_KEY) || 'null'); } catch { return null; } };
  const sprosWrite = (v) => { try { if (v) localStorage.setItem(SPROS_KEY, JSON.stringify(v)); else localStorage.removeItem(SPROS_KEY); } catch {} };

  function zapomnitUhod(a) {
    const id = a.dataset.client;
    const ct = a.dataset.ct;
    const kind = a.dataset.way;
    if (!id || !ct || !MESS.some((m) => m.key === kind)) return;
    const c = state.clients.get(id);
    const x = c && c.contacts.find((k) => k.id === ct);
    if (!x || messOf(x)[kind] || messOf(x)['sprosili_' + kind]) return;   // уже знаем или уже спрашивали
    sprosWrite({ id, ct, kind, at: Date.now(), ushli: false });
  }

  function sprosPora() {
    const z = sprosRead();
    if (!z || !z.ushli) return null;
    if (Date.now() - z.at > SPROS_SROK) { sprosWrite(null); return null; }
    const c = state.clients.get(z.id);
    const x = c && c.contacts.find((k) => k.id === z.ct);
    if (!x || messOf(x)[z.kind] || messOf(x)['sprosili_' + z.kind]) { sprosWrite(null); return null; }
    return { c, x, kind: z.kind };
  }

  function sprositProMess() {
    const dlg = $('#dlg-mess');
    if (!dlg || dlg.open || document.hidden) return;
    const z = sprosPora();
    if (!z) return;
    sprosCtx = { id: z.c.id, ct: z.x.id, kind: z.kind };
    const nazvanie = (MESS.find((m) => m.key === z.kind) || {}).label || '';
    const kto = str(z.x.name).trim() || clientName(z.c);
    $('#mess-q').textContent = `Написали? У этого номера есть ${nazvanie}?`;
    $('#mess-sub').textContent = [kto, str(z.x.phone).trim()].filter(Boolean).join(' · ');
    sprosWrite(null);                      // спрашиваем один раз, даже если сейчас закроют
    dlg.showModal();
    fitSheets();
  }

  function stavitMess(id, ctId, kind, val, sprosili) {
    const c = state.clients.get(id);
    if (!c) return;
    const contacts = updateContact(c, ctId, (x) => {
      x.mess = { ...messOf(x), [kind]: val };
      if (sprosili) x.mess['sprosili_' + kind] = true;
    });
    if (!contacts) return;
    patch(id, { contacts }, { now: true });
    if (state.openId === id && $('#dlg-card').open) renderCard();
  }

  function bindMess() {
    const dlg = $('#dlg-mess');
    if (!dlg) return;
    dlg.addEventListener('click', (e) => {
      const b = e.target.closest('[data-mess-ans]');
      if (!b) return;
      const otvet = b.dataset.messAns;
      const ctx = sprosCtx;
      sprosCtx = null;
      dlg.close();
      if (!ctx) return;
      stavitMess(ctx.id, ctx.ct, ctx.kind, otvet === 'da' ? 'da' : otvet === 'net' ? 'net' : '', true);
      const nazvanie = (MESS.find((m) => m.key === ctx.kind) || {}).label || '';
      if (otvet === 'da') toast(`Запомнил: ${nazvanie} есть`);
      else if (otvet === 'net') toast(`Запомнил: ${nazvanie} нет`);
      else toast('Хорошо. Пометку можно поставить в карточке контакта');
    });
    // ⚠️ Уход в мессенджер видно только по тому, что приложение спрятали:
    // ссылка могла и не открыться, и тогда спрашивать не о чем.
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[data-way="wa"], a[data-way="tg"]');
      if (a) zapomnitUhod(a);
    }, true);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        const z = sprosRead();
        if (z && !z.ushli) sprosWrite({ ...z, ushli: true });
        return;
      }
      setTimeout(sprositProMess, 400);
    });
    window.addEventListener('pageshow', () => setTimeout(sprositProMess, 800));
  }

  function bindBoard() {
    const board = $('#board');
    $$('.col-list').forEach((el) => { el.dataset.emptyDefault = el.dataset.empty; });

    board.addEventListener('click', (e) => {
      if (Date.now() - justDragged < 350) return;
      const act = e.target.closest('[data-act]');
      const item = e.target.closest('[data-id]');
      if (!item) return;
      const id = item.dataset.id;
      if (act && act.dataset.act === 'way') { onWay(act, e); return; }
      if (act && act.dataset.act === 'vip') {
        const c = state.clients.get(id);
        if (c) patch(id, { vip: !c.vip }, { now: true });
        return;
      }
      openCard(id, item.dataset.deal);
    });
    document.addEventListener('click', (e) => {
      if (!askEl) return;
      if (e.target.closest('.way-ask') || e.target.closest('[data-way="phone"]')) return;
      closeAsk();
    }, true);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAsk(); });

    board.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' || !e.target.matches('[data-id]')) return;
      e.preventDefault();
      openCard(e.target.dataset.id, e.target.dataset.deal);
    });

    $('#agenda').addEventListener('click', (e) => {
      const b = e.target.closest('[data-open]');
      if (b) openCard(b.dataset.open, b.dataset.deal);
    });

    const rb = $('#btn-refresh');
    if (rb) rb.addEventListener('click', () => refreshAll());
    $$('#tabs button').forEach((b) => b.addEventListener('click', () => setTab(b.dataset.tab)));
    let saved = 'work';
    try { saved = localStorage.getItem(TAB_KEY) || 'work'; } catch {}
    setTab(STATUS_KEYS.includes(saved) ? saved : 'work', false);
    const retab = () => setTab(state.tab, false);
    MQ_TABLET.addEventListener('change', retab);
    MQ_PHONE.addEventListener('change', () => { retab(); setupDrag(); });

    // свайп по доске на телефоне переключает колонки
    let sx = 0; let sy = 0; let st = 0;
    board.addEventListener('touchstart', (e) => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); }, { passive: true });
    board.addEventListener('touchend', (e) => {
      if (!MQ_PHONE.matches && !MQ_TABLET.matches) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - sx; const dy = t.clientY - sy;
      if (Date.now() - st > 600 || Math.abs(dx) < 70 || Math.abs(dy) > 45) return;
      const order = MQ_TABLET.matches ? ['work', 'client'] : STATUS_KEYS;
      const cur = MQ_TABLET.matches ? (state.tab === 'work' || state.tab === 'wait' ? 0 : 1) : order.indexOf(state.tab);
      const next = Math.min(order.length - 1, Math.max(0, cur + (dx < 0 ? 1 : -1)));
      if (next !== cur) setTab(order[next]);
    }, { passive: true });

    // ⭐03.11.2026 (этап iOS): на большой доске перерисовываем после паузы в наборе, а не на каждую букву
    let qTimer = null;
    $('#q').addEventListener('input', (e) => {
      const el = e.target;
      clearTimeout(qTimer);
      const go = () => { state.search = el.value; scheduleRender(); };   // значение на момент показа (Esc мог очистить)
      if (state.clients.size > 150) qTimer = setTimeout(go, 120); else go();
    });
    setupDrag();
  }

  let sortables = [];
  function setupDrag() {
    sortables.forEach((s) => s.destroy());
    sortables = [];
    if (!window.Sortable || MQ_PHONE.matches) return;
    sortables = $$('.col-list').map((list) => window.Sortable.create(list, {
      group: 'exded-crm',
      draggable: '.card, .lost-row',
      filter: 'a, button',
      preventOnFilter: false,
      animation: MQ_CALM.matches ? 0 : 160,    // соседи расступаются плавно; при «уменьшить движение» — мгновенно
      easing: 'cubic-bezier(.2, .8, .2, 1)',
      delay: 180,
      delayOnTouchOnly: true,
      touchStartThreshold: 5,
      ghostClass: 'card-ghost',
      chosenClass: 'card-chosen',
      scrollSensitivity: 70,
      onStart: () => document.body.classList.add('dragging'),
      onEnd: (evt) => {
        document.body.classList.remove('dragging');
        justDragged = Date.now();
        const id = evt.item.dataset.id;
        const dealId = evt.item.dataset.deal;
        const to = evt.to.dataset.status;
        if (evt.from === evt.to) { scheduleRender(); return; }
        if (to === 'lost') { openLost(id, dealId, () => scheduleRender()); scheduleRender(); return; }
        setDealStatus(id, dealId, to);
        const c = state.clients.get(id);
        if (c) toast(`«${clientName(c)}» в «${TITLE[to]}»`);
      },
    }));
  }

  /* ===================================================================
     Новый звонок
     =================================================================== */
  const newState = { days: '', status: 'work', matchId: null, dismissed: new Set() };

  /* ⭐03.11.2026 (этап iOS, вариант A). На телефоне «Перезвонить» и «Куда» — сразу под местом
     подсказки: решение о звонке видно без прокрутки на iPhone SE, 16 и 16 Pro Max (как приложение
     с экрана «Домой»; раньше ряд был ниже края на 95–314 px). Место подсказки постоянной высоты,
     поэтому защита от промаха не меняется. Переставляем сами узлы, а не CSS order: порядок для
     VoiceOver и Tab совпадает с тем, что на экране. На планшете и компьютере — прежний порядок. */
  function raskladkaNovogo() {
    const match = $('#new-match');
    const when = $('#new-when') && $('#new-when').closest('.f');
    const status = $('#new-status-wrap');
    if (!match || !when || !status) return;
    if (!raskladkaNovogo.mesto) raskladkaNovogo.mesto = { parent: when.parentElement, before: status.nextSibling };
    if (MQ_PHONE.matches) {
      match.after(when);
      when.after(status);
    } else {
      const { parent, before } = raskladkaNovogo.mesto;
      parent.insertBefore(when, before);
      parent.insertBefore(status, before);
    }
  }

  function openNew() {
    const dlg = $('#dlg-new');
    const f = $('#form-new');
    f.reset();
    newState.days = '';
    newState.status = 'work';
    newState.matchId = null;
    newState.dismissed.clear();
    $$('#new-when button').forEach((b) => b.classList.toggle('on', b.dataset.days === ''));
    $('#new-when-detail').hidden = true;
    f.elements.time.innerHTML = timeOptions('10:00');
    $$('#new-status button').forEach((b) => b.classList.toggle('on', b.dataset.status === 'work'));
    renderMatch();
    raskladkaNovogo();
    $('#new-save').textContent = 'Сохранить';
    $('#new-title').textContent = 'Новый звонок';
    dlg.showModal();
    fitSheets();
    /* ⭐03.11.2026 (этап iOS). На сенсорном экране курсор сам не ставим: iOS на фокус из setTimeout
       клавиатуру не открывал — в «Телефоне» мигал курсор без клавиатуры (проверено на симуляторе),
       а открытая сразу клавиатура закрыла бы ряд «Перезвонить». Одно касание по «Телефону» — и
       клавиатура есть. С мышью и клавиатурой курсор в «Телефоне», как раньше. */
    if (sensornyi()) { if (dlg.contains(document.activeElement)) document.activeElement.blur(); dlg.tabIndex = -1; dlg.focus({ preventScroll: true }); return; }
    setTimeout(() => { f.elements.phone.focus(); fitSheets(); }, 30);
  }

  function findMatch(phone, company) {
    const pd = digits(phone);
    const cq = company.trim().toLowerCase();
    for (const c of state.clients.values()) {
      if (newState.dismissed.has(c.id)) continue;
      if (pd.length >= 6 && c.contacts.some((x) => { const xd = digits(x.phone); return xd && (xd.endsWith(pd.slice(-8)) || pd.endsWith(xd.slice(-8))); })) return c;
    }
    if (cq.length >= 3) {
      for (const c of state.clients.values()) {
        if (newState.dismissed.has(c.id)) continue;
        if ((c.company || '').toLowerCase().startsWith(cq)) return c;
      }
    }
    return null;
  }

  /* ⭐03.11.2026 (этап 3). Подсказка «Уже есть: …» живёт в заранее отведённом месте постоянной
     высоты (.match, высота в app.css): появляется и меняется без сдвига полей и кнопок формы.
     Пока подсказки нет, там тихая строка-заглушка. Длинное имя режется многоточием (целиком — в title).
     matchChangedAt — когда подсказка поменялась: клик по её кнопкам, начатый раньше этого
     или пришедший в первые 0,4 с, не засчитывается (см. bindNew). */
  let matchChangedAt = 0;
  const MATCH_GUARD = 400;
  function setMatch(box, html, empty) {
    if (box.innerHTML === html && box.classList.contains('is-empty') === empty) return;
    box.innerHTML = html;
    box.classList.toggle('is-empty', empty);
    matchChangedAt = performance.now();
  }
  function renderMatch() {
    const f = $('#form-new');
    const box = $('#new-match');
    box.hidden = false;
    if (newState.matchId) {
      const c = state.clients.get(newState.matchId);
      const open = c ? openDeals(c) : [];
      const imya = c ? clientName(c) : '';
      setMatch(box, `<span class="match-text" title="${esc(imya)}">Запишу разговор к клиенту <b>${esc(imya)}</b>${c ? (open.length ? ` · в сделку «${esc(dealTitle(open[0]))}»` : ' · новой сделкой') : ''}</span><span class="match-btns"><button type="button" class="btn ghost" data-match="cancel">Это другой клиент</button></span>`, false);
      $('#new-save').textContent = 'Записать к клиенту';
      $('#new-title').textContent = 'Звонок клиента';
      return;
    }
    const c = findMatch(f.elements.phone.value, f.elements.company.value);
    $('#new-save').textContent = 'Сохранить';
    $('#new-title').textContent = 'Новый звонок';
    if (!c) { setMatch(box, '<span class="match-text">Если такой клиент уже есть, он появится здесь</span>', true); return; }
    const d = activeDeal(c);
    const imya = clientName(c);
    setMatch(box, `<span class="match-text" title="${esc(imya)}">Уже есть: <b>${esc(imya)}</b> в колонке «${esc(TITLE[d ? d.status : 'work'])}»</span><span class="match-btns"><button type="button" class="btn" data-match="use" data-id="${esc(c.id)}">Записать к нему</button><button type="button" class="btn ghost" data-match="no" data-id="${esc(c.id)}">Нет, новый</button></span>`, false);
  }

  function bindNew() {
    const dlg = $('#dlg-new');
    const f = $('#form-new');
    $('#btn-new').addEventListener('click', openNew);
    $('#fab').addEventListener('click', openNew);

    f.elements.phone.addEventListener('input', renderMatch);
    f.elements.company.addEventListener('input', renderMatch);

    // Клик по кнопке подсказки, начатый до её появления (палец/мышь уже шли к другому месту)
    // или в первые 0,4 с после смены подсказки, не засчитывается. Клавиатура (detail 0) — как обычно.
    let downAt = 0;
    dlg.addEventListener('pointerdown', () => { downAt = performance.now(); }, true);
    dlg.addEventListener('click', (e) => {
      if (!e.target.closest('#new-match button') || !e.detail) return;
      const now = performance.now();
      if (now - matchChangedAt < MATCH_GUARD || (downAt && downAt < matchChangedAt)) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    }, true);

    $('#new-match').addEventListener('click', (e) => {
      const b = e.target.closest('[data-match]');
      if (!b) return;
      if (b.dataset.match === 'use') {
        newState.matchId = b.dataset.id;
        const c = state.clients.get(b.dataset.id);
        if (c) {
          if (!f.elements.company.value) f.elements.company.value = c.company;
          // открытая сделка есть — предлагаем её колонку; если все закрыты, разговор начинает новую сделку
          const open = openDeals(c);
          const st = open.length ? open[0].status : 'work';
          newState.status = st;
          $$('#new-status button').forEach((x) => x.classList.toggle('on', x.dataset.status === st));
        }
      } else if (b.dataset.match === 'no') {
        newState.dismissed.add(b.dataset.id);
      } else {
        if (newState.matchId) newState.dismissed.add(newState.matchId);
        newState.matchId = null;
      }
      renderMatch();
    });

    $('#new-when').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      newState.days = b.dataset.days;
      $$('#new-when button').forEach((x) => x.classList.toggle('on', x === b));
      const detail = $('#new-when-detail');
      detail.hidden = b.dataset.days === '';
      if (!detail.hidden) {
        const slot = defaultSlot(Number(b.dataset.days));
        f.elements.date.value = slot.date;
        f.elements.time.innerHTML = timeOptions(slot.time);
      }
    });

    $('#new-status').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      newState.status = b.dataset.status;
      $$('#new-status button').forEach((x) => x.classList.toggle('on', x === b));
    });

    const filled = () => ['phone', 'company', 'name', 'product', 'talk', 'agreed'].some((n) => f.elements[n].value.trim());
    dlg.addEventListener('click', (e) => {
      // «Отмена» и «✕»: на телефоне закрыть лист больше нечем — фона вокруг него нет
      if (e.target.closest('[data-close]')) {
        if (!filled() || window.confirm('Закрыть без сохранения?')) dlg.close();
        return;
      }
      if (e.target === dlg && !filled()) dlg.close();
    });
    dlg.addEventListener('cancel', (e) => { if (filled() && !window.confirm('Закрыть без сохранения?')) e.preventDefault(); });
    f.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); f.requestSubmit(); } });

    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const v = (n) => f.elements[n].value.trim();
      const phone = v('phone'); const company = v('company'); const name = v('name');
      const product = v('product'); const talk = v('talk'); const agreed = v('agreed');
      if (!phone && !company && !name && !newState.matchId) { toast('Впишите телефон, компанию или имя', 'err'); f.elements.phone.focus(); return; }

      let next = null;
      if (newState.days !== '') {
        const at = dateFromKeyTime(f.elements.date.value, clampTime(f.elements.time.value));
        if (Number.isNaN(at.getTime())) { toast('Выберите дату звонка', 'err'); return; }
        if (at.getTime() < Date.now() - 60000) { toast('Это время уже прошло', 'err'); return; }
        next = { at: at.toISOString(), kind: f.elements.kind.value === 'meeting' ? 'meeting' : 'call' };
      }
      const t = nowIso();
      const logEntry = talk ? [{ id: uid(), at: t, text: talk }] : [];

      let savedId;
      let savedDeal;
      if (newState.matchId && state.clients.get(newState.matchId)) {
        const c = state.clients.get(newState.matchId);
        const contacts = clone(c.contacts);
        const pd = digits(phone);
        const known = contacts.find((x) => (pd && digits(x.phone).endsWith(pd.slice(-8))) || (name && x.name.toLowerCase() === name.toLowerCase()));
        if (known) {
          if (name && !known.name) known.name = name;
          if (phone && !known.phone) known.phone = phone;
        } else if (phone || name) {
          contacts.push({ id: uid(), name, role: '', phone, email: '', dm: false, main: !contacts.length, channels: phone ? ['phone'] : [], mess: { ...PUSTAYA_MESS } });
        }
        // открытая сделка есть — дописываем в неё; все закрыты — это новая покупка, новая сделка
        const open = openDeals(c);
        const deals = clone(c.deals);
        let d = open.length ? deals.find((x) => x.id === open[0].id) : null;
        if (!d) {
          d = newDeal({ product, agreed, next, status: newState.status });
          if (CLOSED.includes(d.status)) d.closed_at = t;
          deals.push(d);
        } else {
          if (product) d.product = product;
          if (agreed) d.agreed = agreed;
          if (next) d.next = next;
          if (newState.status !== d.status) {
            d.status = newState.status;
            d.status_at = t;
            d.closed_at = CLOSED.includes(d.status) ? t : null;
            if (d.status !== 'lost') d.lost_at = null;
          }
        }
        const changes = { contacts, deals, log: [...logEntry, ...c.log], last_contact_at: t };
        if (company && !c.company) changes.company = company;
        patch(c.id, changes, { now: true });
        ensureCustomerNo(c.id);
        savedId = c.id;
        savedDeal = d.id;
      } else {
        const deal = newDeal({ product, agreed, next, status: newState.status });
        if (CLOSED.includes(deal.status)) deal.closed_at = deal.status_at;
        const created = await createClient({
          company, log: logEntry, deals: [deal],
          contacts: phone || name ? [{ id: uid(), name, role: '', phone, email: '', dm: false, main: true, channels: phone ? ['phone'] : [], mess: { ...PUSTAYA_MESS } }] : [],
        });
        savedId = created.id;
        savedDeal = created.deals[0].id;
      }
      dlg.close();
      setTab(newState.status);
      toast('Сохранено', '', { label: 'Открыть', fn: () => openCard(savedId, savedDeal) });
    });
  }

  /* ===================================================================
     Карточка клиента
     =================================================================== */
  let cardRenderedJSON = '';

  function currentDeal(c) {
    if (!c) return null;
    return dealOf(c, state.openDeal) || activeDeal(c);
  }

  function openCard(id, dealId) {
    const c = state.clients.get(id);
    if (!c) return;
    state.openId = id;
    state.openDeal = (dealId && dealOf(c, dealId) ? dealId : (activeDeal(c) || {}).id) || null;
    ensureCustomerNo(id);
    renderCard();
    const dlg = $('#dlg-card');
    if (!dlg.open) {
      dlg.showModal();
      // ⭐03.11.2026 (этап iOS). showModal ставит фокус на первую кнопку — звезду VIP, и Safari на iPhone
      // обводил её оранжевой рамкой при каждом открытии пальцем. После касания фокус держит само окно;
      // с клавиатуры (Tab, Enter) всё как было — первая кнопка с видимой рамкой.
      if (lastInputPointer) { dlg.tabIndex = -1; dlg.focus({ preventScroll: true }); }
    }
    fitSheets();
    const scroller = $('.cs-scroll');
    if (scroller) scroller.scrollTop = 0;
  }

  /* ⭐03.11.2026 (этап 2). В событии Google только «Anruf/Termin: компания» и ссылка на карточку CRM:
     без телефона, имени контакта, товара и договорённостей — то же, что в подписке (ics.js). */
  function gcalUrl(c, d) {
    const start = new Date(d.next.at);
    const end = new Date(start.getTime() + (d.next.kind === 'meeting' ? 60 : 15) * 60000);
    const stamp = (x) => { const p = tzParts(x); return `${p.y}${pad(p.m)}${pad(p.d)}T${pad(p.h)}${pad(p.mi)}00`; };
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: ExdedIcs.summaryOf(c, d.next),
      dates: `${stamp(start)}/${stamp(end)}`,
      ctz: TZ,
      details: ExdedIcs.cardUrl(c.id, d.id),
    });
    return `https://calendar.google.com/calendar/render?${params}`;
  }

  // ⭐03.11.2026 (этап 2). «В календарь»: файл .ics на одно событие — то же содержание, что в подписке
  function icsFile(c, d) {
    const day = dayKey(new Date(d.next.at));
    const name = `EXDED-${d.next.kind === 'meeting' ? 'Termin' : 'Anruf'}-${day}.ics`;
    const url = URL.createObjectURL(new Blob([ExdedIcs.single(c, d)], { type: 'text/calendar;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    window.__crmIcs = { name };
  }

  function nextHTML(c, d) {
    if (!d.next) {
      return `<div class="cs-sec-head"><h3>Перезвонить</h3></div>
<div class="chips">
  <button type="button" data-act="next-set" data-days="0">Сегодня</button>
  <button type="button" data-act="next-set" data-days="1">Завтра</button>
  <button type="button" data-act="next-set" data-days="3">Через 3 дня</button>
  <button type="button" data-act="next-set" data-days="7">Через неделю</button>
</div>`;
    }
    const dt = new Date(d.next.at);
    const due = dueInfo(d.next);
    return `<div class="cs-sec-head"><h3>Перезвонить</h3><span class="due ${due.cls}">${esc(due.label)}</span></div>
<div class="next">
  <div class="next-row">
    <input type="date" data-next="date" value="${esc(dayKey(dt))}" aria-label="Дата">
    <select data-next="time" aria-label="Время">${timeOptions(timeStr(dt))}</select>
    <select data-next="kind" aria-label="Что"><option value="call"${d.next.kind !== 'meeting' ? ' selected' : ''}>Звонок</option><option value="meeting"${d.next.kind === 'meeting' ? ' selected' : ''}>Встреча</option></select>
  </div>
  <div class="next-actions">
    <button type="button" class="btn" data-act="next-done">${ICON.check}Сделано</button>
    <button type="button" class="btn" data-act="next-ics">${ICON.cal}В календарь</button>
    <a class="btn" href="${esc(gcalUrl(c, d))}" target="_blank" rel="noopener noreferrer">${ICON.cal}В Google Календарь</a>
    <button type="button" class="btn ghost" data-act="next-clear">Не нужно</button>
  </div>
</div>`;
  }

  function catRowsHTML(q) {
    if (catalog.status === 'off') return '<p class="hint cat-off">Каталог сайта здесь не работает: он подключён в версии CRM на GitHub. Впишите товар руками кнопкой ниже.</p>';
    if (catalog.status === 'loading' && !catalog.items.length) return '<p class="hint">Загружаю каталог сайта…</p>';
    if (!catalog.items.length) {
      return `<p class="hint cat-off">Каталог сайта не отвечает${catalog.error ? ` (${esc(catalog.error)})` : ''}. Впишите товар руками кнопкой ниже.</p>`;
    }
    const count = `В каталоге ${catalog.items.length} ${plural(catalog.items.length, 'товар', 'товара', 'товаров')}`;
    if (!catPick.open) return `<p class="hint">${esc(count)}${catalog.at ? ` · обновлён ${esc(fmtDateTime(catalog.at))}` : ''} · нажмите на поле, чтобы посмотреть</p>`;
    const rows = catalogFind(q);
    if (!rows.length) return '<p class="hint">Ничего не нашлось. Впишите товар руками кнопкой ниже.</p>';
    const total = String(q || '').trim() ? `Нашлось ${rows.length} из ${catalog.items.length}` : count;
    return `<div class="cat-head">${esc(total)}</div>
<div class="cat-list" role="listbox">${rows.map((it) => `<button type="button" class="cat-row" data-act="cat-add" data-pid="${esc(it.id)}" role="option">
  <span class="cat-name">${esc(it.name)}</span>
  <span class="cat-price">${it.price === null ? '' : (it.from ? 'от ' : '') + esc(fmtMoney(it.price))}</span>
</button>`).join('')}</div>`;
  }

  function openCatList(scroll) {
    if (catPick.open || !catalog.items.length) return;
    catPick.open = true;
    refreshCatalogUI();
    if (scroll) {
      const box = $('.cat-pick');
      if (box) box.scrollIntoView({ block: 'nearest' });
    }
  }
  function closeCatList() {
    if (!catPick.open) return false;
    catPick.open = false;
    refreshCatalogUI();
    return true;
  }

  function catalogPickerHTML() {
    return `<div class="cat-pick">
  <div class="cat-fields">
    <input data-cat-q placeholder="Товар из каталога exded.com" aria-label="Поиск товара в каталоге" autocomplete="off">
    <input data-cat-qty value="1" inputmode="decimal" aria-label="Количество" title="Количество">
  </div>
  <div data-cat-out>${catRowsHTML('')}</div>
</div>`;
  }

  // перерисовать только подборщик — чтобы поле поиска не теряло фокус
  function refreshCatalogUI() {
    const out = $('[data-cat-out]');
    const q = $('[data-cat-q]');
    if (out) out.innerHTML = catRowsHTML(q ? q.value : '');
  }

  // Пусто — человек ещё набирает, ругаться рано. Ноль, минус и мусор — не принимаем.
  function qtyBad(raw) {
    const t = String(raw == null ? '' : raw).trim();
    if (!t) return false;
    const n = Number(t.replace(',', '.'));
    return !Number.isFinite(n) || n < 1;
  }
  function markQty(input, bad) {
    input.classList.toggle('is-bad', bad);
    const meta = input.closest('[data-item]').querySelector('.item-meta');
    if (!meta) return;
    let warn = meta.querySelector('.item-warn');
    if (bad && !warn) { warn = document.createElement('span'); warn.className = 'item-warn'; warn.textContent = 'не меньше 1'; meta.prepend(warn); }
    if (!bad && warn) warn.remove();
  }

  // Подпись под строкой позиции: каталожная цена как справка, скидка и пометка брутто/нетто
  function itemMetaHTML(it) {
    // ⚠️ в базе каталожная лежит брутто; сравнивать её с договорной можно только
    // после перевода в тот же вид, иначе «−49 €» покажется там, где на самом деле +19 %
    const list = listPokaz(it);
    const own = Number.isFinite(it.price) ? it.price : null;
    const diff = list !== null && own !== null ? r2(own - list) : null;
    let badge = '';
    if (diff !== null && diff < 0) {
      const pc = Math.round((-diff / list) * 100);
      badge = `<span class="item-diff is-cut">−${pc >= 1 ? pc + ' %' : esc(fmtMoney(-diff))}</span>`;
    } else if (diff !== null && diff > 0) {
      badge = `<span class="item-diff is-up">+${esc(fmtMoney(diff))}</span>`;
    }
    return `${list !== null ? `<span class="item-list" title="Цена каталога exded.com на день добавления">Каталог ${esc(fmtMoney(list))}</span>` : ''}
${badge}
<button type="button" class="item-tag" data-act="item-vat" aria-pressed="${it.gross}" title="Нажмите, чтобы переключить. Меняется только запись цены: 21 099 брутто = 17 730,25 нетто. Нетто, НДС и брутто внизу остаются прежними.">${it.gross ? 'брутто · с НДС 19 %' : 'нетто · без НДС'}</button>`;
  }

  // Крестик показываем только у открытой сделки и только если она не единственная:
  // клиент без сделок теряет смысл, а промахнуться по соседней таблетке нельзя.
  const dealDocNos = (d) => (d.docs || []).map((x) => x.no).filter(Boolean);
  // Справка под полем «Счёт №»: какие документы по этой сделке уже выпущены.
  // Руками не правится, порядок — как выпускали (в d.docs они дописываются в конец).
  function dealDocNosHTML(d) {
    const docs = (d.docs || []).filter((x) => x && x.no);
    if (!docs.length) return '';
    const sep = ' <span class="doc-nos-sep">\u00b7</span> ';
    const rows = docs.map((r) => {
      const chasti = [
        `<b>${esc(r.no)}</b>`,
        esc((DOC_KIND[r.kind] || {}).label || r.kind),
        esc(r.date ? fmtLongDate(r.date) : ''),
        esc(docMoney(r.total)),
      ].filter(Boolean);
      return `<li>${chasti.join(sep)}</li>`;
    }).join('');
    return `<ul class="hint doc-nos">${rows}</ul>`;
  }

  function dealDelHTML(c, d, on) {
    if (!on || c.deals.length < 2) return '';
    const docs = dealDocNos(d);
    const why = docs.length
      ? `Удалить сделку «${dealTitle(d)}» — выпущены документы ${docs.join(', ')}, спросим ПИН-код`
      : `Удалить сделку «${dealTitle(d)}»`;
    return `<button type="button" class="deal-del${docs.length ? ' has-docs' : ''}" data-act="deal-del" data-deal="${esc(d.id)}" aria-label="${esc(why)}" title="${esc(why)}">${ICON.close}</button>`;
  }

  // Кнопка показывается, только когда есть что подставить и это не то же самое
  /* Три строки под позициями — те же цифры, что уйдут в Angebot и Proforma. */
  function itemsSumsHTML(d) {
    const t = itemsVat(d);
    if (!t) return '';
    const podskazka = 'Так же считают Angebot и Proforma: цена позиции округляется до центов, НДС 19 % берётся от суммы нетто.';
    return `<div class="items-sums" title="${esc(podskazka)}">
  <span>Нетто</span><b>${esc(fmtMoney(t.net))}</b>
  <span>НДС 19 %</span><b>${esc(fmtMoney(t.vat))}</b>
  <span class="is-total">Брутто</span><b class="is-total">${esc(fmtMoney(t.total))}</b>
</div>`;
  }

  function amountFromItemsHTML(d) {
    const s = itemsSum(d);
    if (!s || s === d.amount) return '';
    return `<button type="button" class="from-items" data-act="amount-from-items" title="Поставить в поле итог позиций: ${esc(fmtMoney(s))}">из позиций</button>`;
  }

  function dealsHTML(c, cur) {
    const tabs = c.deals.map((d) => {
      const on = cur && d.id === cur.id;
      const sum = Number.isFinite(d.amount) ? fmtMoney(d.amount) : '';
      const del = dealDelHTML(c, d, on);
      return `<span class="deal-box${del ? ' has-del' : ''}">
  <button type="button" class="deal-tab s-${d.status}${on ? ' on' : ''}" data-act="deal-pick" data-deal="${esc(d.id)}" aria-pressed="${on}">
    <i class="deal-dot" aria-hidden="true"></i><span class="deal-name">${esc(dealTitle(d))}</span><span class="deal-meta">${esc(TITLE[d.status])}${sum ? ' · ' + esc(sum) : ''}</span>
  </button>${del}
</span>`;
    }).join('');
    if (!cur) return `<div class="cs-sec-head"><h3>Сделки</h3></div><div class="deal-tabs">${tabs}</div>`;
    const items = cur.items.map((it) => `<div class="item-row${it.gross ? ' is-gross' : ''}" data-item="${esc(it.id)}">
  <input data-ibind="name" value="${esc(it.name)}" placeholder="Наименование" aria-label="Наименование">
  <input data-ibind="qty" value="${esc(qtyInput(it.qty))}" inputmode="decimal" aria-label="Количество">
  <input data-ibind="price" value="${esc(amountInput(it.price))}" inputmode="decimal" placeholder="цена" aria-label="Ваша цена по этой сделке" title="Ваша цена по этой сделке. Пусто — в расчёт идёт каталожная.">
  <button type="button" class="icon-btn" data-act="item-del" aria-label="Удалить позицию">${ICON.trash}</button>
  <div class="item-meta">${itemMetaHTML(it)}</div>
</div>`).join('');
    return `<div class="cs-sec-head"><h3>Сделки</h3><span class="cs-count">${c.deals.length}</span></div>
<div class="deal-tabs">${tabs}<button type="button" class="deal-tab deal-add" data-act="deal-add">${ICON.plus}<span class="deal-name">Новая сделка</span></button></div>
<div class="deal-body">
  <label class="f"><span>Название сделки</span><input data-dbind="title" value="${esc(cur.title)}" placeholder="${esc(dealTitle(cur))}"></label>
  <label class="f"><span>Что хочет купить</span><textarea data-dbind="product" rows="2">${esc(cur.product)}</textarea></label>
  <div class="cs-grid">
    <div class="cs-bill">
      <label class="f"><span>Счёт № (Rechnung, вручную)</span><input data-dbind="invoice_no" value="${esc(cur.invoice_no)}" title="Номер настоящего счёта — Rechnung. Его выписывают вручную после отгрузки. Номера Angebot и Proforma сюда не подставляются."></label>
      ${dealDocNosHTML(cur)}
    </div>
    <label class="f money"><span class="f-amount">Сумма, €${amountFromItemsHTML(cur)}</span><input data-dbind="amount" inputmode="decimal" value="${esc(amountInput(cur.amount))}"></label>
  </div>
  <div class="items">
    <div class="items-head"><span>Позиции</span><span class="items-cols">кол-во · ваша цена</span></div>
    ${catalogPickerHTML()}
    ${items}
    <div class="items-foot">
      <button type="button" class="link-btn" data-act="item-add">+ Добавить позицию</button>
      ${itemsSumsHTML(cur)}
    </div>
  </div>
  <p class="hint deal-dates">Сделка создана ${esc(fmtLongDate(cur.created_at))}${cur.closed_at ? ` · закрыта ${esc(fmtLongDate(cur.closed_at))}` : ''}</p>
</div>`;
  }

  /* Переключатель пометки — в карточке контакта, а не долгим нажатием на значок:
     у городского номера значка нет вовсе, поставить на нём «есть» было бы негде,
     а на айфоне долгое нажатие по ссылке открывает своё меню. Три кнопки — три
     состояния, каждое нажатие сразу выбирает ответ, угадывать нечего. */
  function messHTML(x) {
    const tip = tipNomera(x.phone);
    const mess = messOf(x);
    return `<div class="contact-mess">${MESS.map((m) => {
    const cur = mess[m.key];
    const vidno = pokazatMess(x, m.key);
    const pochemu = cur ? 'по вашей пометке' : tip === 'net' ? 'номера нет' : tip === 'fix' ? 'номер городской' : 'номер мобильный';
    return `<div class="mess" data-mess="${m.key}" role="group" aria-label="${esc(m.label)} у этого номера">
      <span class="mess-label">${esc(m.label)}</span>
      ${MESS_OTVETY.map((o) => `<button type="button" class="mess-btn${cur === o.val ? ' on' : ''}" data-act="c-mess" data-mess="${m.key}" data-val="${o.val}" aria-pressed="${cur === o.val}">${o.label}</button>`).join('')}
      <span class="mess-vid">${vidno ? 'значок показан' : 'значок скрыт'} · ${pochemu}</span>
    </div>`;
  }).join('')}</div>`;
  }

  /* ⭐03.11.2026 (этап 2). Почта, похожая на ошибку (заявка с сайта сохраняет её как есть),
     помечается оранжевым «Почта: проверить». Само значение не меняется. */
  const pochtaProverit = (v) => { const s2 = str(v).trim(); return Boolean(s2) && !/^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(s2); };
  function contactsHTML(c) {
    const rows = c.contacts.map((x) => {
      const wa = pokazatMess(x, 'wa') ? waDigits(x.phone) : '';
      const tg = pokazatMess(x, 'tg') ? waDigits(x.phone) : '';
      const komu = ` data-client="${esc(c.id)}" data-ct="${esc(x.id)}"`;
      return `<div class="contact" data-contact="${esc(x.id)}">
  <button type="button" class="main-star${x.main ? ' on' : ''}" data-act="c-main" aria-pressed="${x.main}" aria-label="С ним ведём общение" title="С ним ведём общение">${ICON.star}</button>
  <div class="contact-fields">
    <input data-cbind="name" value="${esc(x.name)}" placeholder="Имя" aria-label="Имя">
    <input data-cbind="role" value="${esc(x.role)}" placeholder="Должность" aria-label="Должность">
    <input data-cbind="phone" value="${esc(x.phone)}" type="tel" inputmode="tel" placeholder="Телефон" aria-label="Телефон">
    <input data-cbind="email" value="${esc(x.email)}" type="email" inputmode="email" placeholder="Email" aria-label="Email"${pochtaProverit(x.email) ? ' class="is-check"' : ''}>
  </div>
  <p class="mail-check" data-mail-check${pochtaProverit(x.email) ? '' : ' hidden'}>Почта: проверить</p>
  <div class="contact-tools"><button type="button" class="icon-btn" data-act="c-del" aria-label="Удалить контакт">${ICON.trash}</button></div>
  <div class="contact-opts">
    <button type="button" class="pill dm${x.dm ? ' on' : ''}" data-act="c-dm" aria-pressed="${x.dm}">ЛПР</button>
    <span class="contact-go">
      ${x.phone ? `<a class="icon-btn" href="tel:${esc(telHref(x.phone))}" aria-label="Позвонить">${ICON.phone}</a>` : ''}
      ${wa ? `<a class="icon-btn" href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener noreferrer" data-way="wa"${komu} aria-label="Написать в WhatsApp">${ICON.wa}</a>` : ''}
      ${tg ? `<a class="icon-btn" href="https://t.me/+${esc(tg)}" target="_blank" rel="noopener noreferrer" data-way="tg"${komu} aria-label="Написать в Telegram">${ICON.tg}</a>` : ''}
      ${x.email ? `<a class="icon-btn" href="mailto:${esc(x.email)}" aria-label="Написать письмо">${ICON.mail}</a>` : ''}
    </span>
  </div>
  ${messHTML(x)}
</div>`;
    }).join('');
    const links = LINKS.map((l) => {
      const href = linkHref(c.links[l.key]);
      const put = `links.${l.key}`;
      return `<div class="link-row${klassPolya(c, put)}">
  <span class="link-label">${esc(l.label)}${metkaIstochnika(c, put)}</span>
  <input data-lbind="${l.key}" value="${esc(c.links[l.key])}" placeholder="${esc(l.placeholder)}" inputmode="url" aria-label="${esc(l.label)}">
  ${href ? `<a class="icon-btn" href="${esc(href)}" target="_blank" rel="noopener noreferrer" aria-label="Открыть ${esc(l.label)}">${ICON.link}</a>` : '<span class="icon-btn is-off" aria-hidden="true"></span>'}
</div>`;
    }).join('');
    return `<div class="cs-sec-head"><h3>Контакты</h3></div>${rows}<button type="button" class="link-btn" data-act="c-add">+ Добавить контакт</button>
<div class="links">${links}</div>`;
  }

  /* Метка «дополнено» и подсказка у поля. Оранжевым — только дополненное;
     слова клиента и то, что вписал владелец, обычным цветом. */
  function metkaIstochnika(c, put) {
    const z = istochnikDlya(c, put);
    if (!z) return '';
    const dop = z.kto === 'dopolneno';
    const est = Boolean(z.podskazka);
    if (!dop && !est) return '';
    const podpis = dop ? `Дополнено из внешнего источника: ${z.otkuda || 'источник не указан'}` : `Есть подсказка из внешнего источника: ${z.podskazka.otkuda}`;
    return `<button type="button" class="istochnik${dop ? ' is-dop' : ' is-podskazka'}" data-act="istochnik" data-put="${esc(put)}" aria-label="${esc(podpis)}" title="${esc(podpis)}">${dop ? ICON.dop : ICON.podskazka}</button>`;
  }
  const klassPolya = (c, put) => (dopolneno(c, put) ? ' is-dop' : (istochnikDlya(c, put) && istochnikDlya(c, put).podskazka ? ' is-podskazka' : ''));

  function aboutHTML(c) {
    return `<div class="cs-sec-head"><h3>О клиенте</h3></div>
<textarea data-bind="about" rows="3" placeholder="Чем занимается, кто принимает решения, о чём помнить при разговоре" aria-label="О клиенте">${esc(c.about)}</textarea>`;
  }

  function billingHTML(c) {
    const fields = BILLING.map((b) => {
      const put = `billing.${b.key}`;
      return `<label class="f${b.wide ? ' wide' : ''}${b.key === 'customer_no' ? ' money' : ''}${klassPolya(c, put)}"><span>${esc(b.label)}${metkaIstochnika(c, put)}</span><input data-bbind="${b.key}" value="${esc(c.billing[b.key])}" placeholder="${esc(b.placeholder || '')}"${b.key === 'customer_no' ? ' inputmode="numeric"' : ''}></label>`;
    }).join('');
    return `<div class="cs-sec-head"><h3>Реквизиты</h3></div>
<div class="bill-grid">${fields}</div>
<p class="hint">Отсюда данные пойдут в счета и предложения. Номер клиента присваивается сам при первой сделке, начиная с 10001; менять его без нужды не стоит.</p>`;
  }

  function logHTML(c) {
    const items = c.log.map((e) => `<li data-log="${esc(e.id)}"><time>${esc(fmtDateTime(e.at))}</time><p>${esc(e.text)}</p><button type="button" class="icon-btn" data-act="log-del" aria-label="Удалить запись">${ICON.trash}</button></li>`).join('');
    return `<div class="cs-sec-head"><h3>История разговоров</h3></div>${items ? `<ul class="log">${items}</ul>` : '<p class="hint">Пока нет записей.</p>'}`;
  }

  function buysHTML(c) {
    const rows = purchases(c);
    if (!rows.length) return '';
    const sum = rows.reduce((acc, d) => acc + (Number.isFinite(d.amount) ? d.amount : 0), 0);
    return `<section class="cs-sec">
  <div class="cs-sec-head"><h3>Покупки</h3>${sum ? `<span class="cs-count">${esc(fmtMoney(Math.round(sum)))}</span>` : ''}</div>
  <ul class="buys">${rows.map((d) => `<li data-act="deal-pick" data-deal="${esc(d.id)}" tabindex="0">
    <time>${esc(d.closed_at ? fmtLongDate(d.closed_at) : '')}</time>
    <p>${esc(str(d.product).trim() || dealTitle(d))}</p>
    <b>${esc(Number.isFinite(d.amount) ? fmtMoney(d.amount) : '')}</b>
  </li>`).join('')}</ul>
</section>`;
  }

  function ordersHTML(c) {
    if (!c.orders.length) return '';
    const sum = c.orders.reduce((acc, o) => acc + (Number.isFinite(o.total) ? o.total : 0), 0);
    return `<section class="cs-sec">
  <div class="cs-sec-head"><h3>Заказы с сайта</h3>${sum ? `<span class="cs-count">${esc(fmtMoney(Math.round(sum)))}</span>` : ''}</div>
  <ul class="orders">${c.orders.map((o) => `<li>
    <b>№ ${esc(o.number)}</b>
    <time>${esc(o.at ? fmtDateTime(o.at) : '')}</time>
    <span class="order-sum">${esc(Number.isFinite(o.total) ? fmtMoney(o.total) : '')}</span>
    ${linkHref(o.url) ? `<a class="order-link" href="${esc(linkHref(o.url))}" target="_blank" rel="noopener noreferrer">Открыть в магазине</a>` : ''}
  </li>`).join('')}</ul>
  <p class="hint">Заказы ведёт сам магазин: статусы, оплата и отправка — там. Здесь только отметка, что заказ был.</p>
</section>`;
  }

  /* ===================================================================
     Документы: Angebot и Proforma. Собираются в браузере (src/docs.js),
     номер выдаёт база — он ставится один раз и больше не меняется.
     ⛔ Rechnung не делаем: §14 UStG, счёт выписывается руками.
     =================================================================== */
  const DOC_KIND = {
    angebot: { label: 'Angebot', prefix: 'AG' },
    proforma: { label: 'Proforma', prefix: 'PF' },
  };
  const docNo = (prefix, n) => prefix + String(n).padStart(4, '0');
  const docMoney = (n) => (window.ExdedDocs && Number.isFinite(n) ? ExdedDocs.moneyDE(n) : fmtMoney(n));
  let docBusy = false;

  function normalizeDocItem(it) {
    const x = {
      name: str(it && it.name),
      qty: parseQty(it && it.qty),
      price: num(it && it.price),
      gross: Boolean(it && it.gross),
      note: str(it && it.note),
    };
    // каталожную кладём только когда она есть: у документов, выпущенных раньше,
    // её нет и быть не должно — иначе они пересоберутся иначе
    const list = num(it && it.list_price);
    if (list !== null) x.list_price = list;
    // то же и с НДС строки: он появился 22.09.2026, у прежних документов его нет,
    // и они по-прежнему считаются прежним правилом
    const vat = num(it && it.vat);
    if (vat !== null) x.vat = vat;
    return x;
  }
  function normalizeDocClient(x) {
    const s = x && typeof x === 'object' ? x : {};
    return { company: str(s.company), street: str(s.street), zip: str(s.zip), city: str(s.city), ustId: str(s.ustId), customerNo: str(s.customerNo) };
  }
  function normalizeDocRec(x) {
    const r = {
      id: uid(), kind: 'angebot', no: '', at: null, date: null, until: null,
      plan: '100', plan_custom: null, subject: '', note: '',
      client: null, items: [], net: null, vat: null, total: null,
      ...(x && typeof x === 'object' ? x : {}),
    };
    r.id = r.id || uid();
    r.kind = r.kind === 'proforma' ? 'proforma' : 'angebot';
    r.no = str(r.no);
    r.subject = str(r.subject);
    r.note = str(r.note);
    r.plan = str(r.plan) || '100';
    r.plan_custom = Number.isFinite(r.plan_custom) ? r.plan_custom : null;
    r.client = normalizeDocClient(r.client);
    r.items = (Array.isArray(r.items) ? r.items : []).filter(Boolean).map(normalizeDocItem);
    for (const k of ['net', 'vat', 'total']) r[k] = typeof r[k] === 'number' && Number.isFinite(r[k]) ? r[k] : null;
    return r;
  }

  // Данные для сборки PDF: всё берётся из записи, поэтому документ
  // через месяц соберётся ровно таким же, как в день создания.
  function docPayload(rec) {
    const base = { no: rec.no, date: rec.date, client: rec.client, subject: rec.subject, items: rec.items, note: rec.note };
    if (rec.kind === 'proforma') return { ...base, dueDate: rec.until, plan: rec.plan, planCustom: rec.plan_custom };
    return { ...base, validUntil: rec.until };
  }
  function docClientOf(c) {
    const b = c.billing;
    return normalizeDocClient({
      company: b.company_legal || c.company,
      street: b.street, zip: b.zip, city: b.city,
      ustId: b.ust_id, customerNo: b.customer_no,
    });
  }
  // Тема уходит клиенту и печатается шрифтом документа, а кириллицы в нём нет.
  // Название сделки по-русски («Заявка с сайта, 18 сент») в документ не идёт вовсе —
  // остаётся только немецкая часть. Латинское название печатается как было.
  function docSubject(kind, d) {
    const title = str(dealTitle(d)).trim();
    const printable = Boolean(title) && window.ExdedDocs && ExdedDocs.unsupported(title).length === 0;
    const ag = d.docs.filter((x) => x.kind === 'angebot').slice(-1)[0];
    // Нечего печатать — подстрочника нет вовсе: заголовок документа и так «Angebot».
    // У Proforma остаётся только ссылка на предложение, если оно было.
    if (kind !== 'proforma') return printable ? `${title} – Angebot` : '';
    if (printable) return ag ? `${title} · zum Angebot ${ag.no}` : `${title} – Proforma-Rechnung`;
    return ag ? `zum Angebot ${ag.no}` : '';
  }
  /* ⭐22.09.2026. В документе всё считается от НЕТТО, поэтому в снимок кладём
     уже переведённые числа и пометку gross:false. Два плюса:
     • зачёркнутая каталожная печатается в том же виде, что и цена позиции;
     • документ хранит ровно то, что напечатано, и через год соберётся так же.
     ⚠️Снимки СТАРЫХ документов не трогаем: они лежат как лежали и пересобираются
     байт в байт — здесь только то, из чего делается НОВЫЙ документ. */
  const docItemsOf = (d) => d.items
    .filter((it) => str(it.name).trim() && Number.isFinite(itemPrice(it)))
    .map((it) => normalizeDocItem({
      name: it.name,
      qty: it.qty,
      price: Number.isFinite(it.price) ? (it.gross ? netIzBrutto(it.price) : r2(it.price)) : null,
      list_price: Number.isFinite(it.list_price) ? netIzBrutto(it.list_price) : null,
      gross: false,
      // НДС строки кладём готовым числом: у позиции из магазина он посчитан от брутто
      vat: (strokaVat(it) || {}).vat,
    }));

  // Умеет ли это устройство отдавать PDF в системное меню. Спрашиваем про файл,
  // а не про «есть ли share вообще»: на ноутбуке share обычно есть, а файл не берёт.
  function canShareFile(file) {
    try {
      return Boolean(navigator.share && navigator.canShare && navigator.canShare({ files: [file] }));
    } catch { return false; }
  }
  let shareOk = null;
  function shareSupported() {
    if (shareOk !== null) return shareOk;
    shareOk = false;
    try {
      if (typeof File === 'function') {
        shareOk = canShareFile(new File([new Blob(['x'], { type: 'application/pdf' })], 'x.pdf', { type: 'application/pdf' }));
      }
    } catch { shareOk = false; }
    return shareOk;
  }

  function buildDoc(rec) {
    if (!window.ExdedDocs) throw new Error('Модуль документов не загрузился, обновите страницу');
    const doc = ExdedDocs.build(rec.kind, docPayload(rec));
    return { doc, blob: new Blob([doc.bytes], { type: 'application/pdf' }) };
  }
  const OVERFLOW_MSG = 'Документ не помещается на один лист: уберите позиции или сократите примечание';

  function saveDoc(made) {
    const url = URL.createObjectURL(made.blob);
    const a = document.createElement('a');
    a.href = url; a.download = made.doc.name;      // имя говорящее: EXDED-Angebot-AG0011.pdf
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }

  // Одно нажатие — один файл. Кнопка в тосте и кнопка в строке документа стоят
  // друг над другом: на телефоне после нажатия по тосту «сквозной» клик попадал
  // в кнопку под ним, и один и тот же документ уходил дважды.
  let lastShare = { id: '', at: 0 };
  async function shareDoc(rec) {
    const now = Date.now();
    if (lastShare.id === rec.id && now - lastShare.at < 2000) return;
    lastShare = { id: rec.id, at: now };

    let made;
    try { made = buildDoc(rec); } catch (e) { toast(e.message || 'Документ не собрался', 'err'); return; }
    if (made.doc.overflow) toast(OVERFLOW_MSG, 'err');
    if (made.doc.unsupported && made.doc.unsupported.length) {
      toast(`Осторожно: в этом документе знаки ${made.doc.unsupported.join(' ')} печатаются как «?». Он выпущен до правки шрифта.`, 'err');
    }
    const file = new File([made.blob], made.doc.name, { type: 'application/pdf' });

    // Не умеет отдать файл — не зовём меню вовсе, сразу сохраняем
    if (!canShareFile(file)) { saveDoc(made); toast('Документ скачан'); return; }

    try {
      // ⚠️ Только files. С title или text мессенджеры (проверено на Telegram)
      // берут текст, а вложение выбрасывают — приходило «Angebot AG0011» без файла.
      await navigator.share({ files: [file] });
    } catch (e) {
      if (e && e.name === 'AbortError') { lastShare = { id: '', at: 0 }; return; }   // сам закрыл меню — не ошибка, можно сразу снова
      saveDoc(made);
      toast('Меню отправки не сработало, документ скачан', 'err');
    } finally {
      lastShare.at = Date.now();                   // отсчёт двух секунд — от конца отправки
    }
  }

  // Пробная сборка с ненастоящим номером: узнаём про непечатаемые знаки и переполнение,
  // ничего при этом не создавая
  function docProbe(kind, c, d, items, plan, planCustom) {
    const rec = normalizeDocRec({
      kind, no: kind === 'proforma' ? 'PF0000' : 'AG0000',
      date: nowIso(), until: nowIso(),
      plan: kind === 'proforma' ? plan || '100' : '100',
      plan_custom: kind === 'proforma' && plan === 'custom' ? planCustom : null,
      subject: docSubject(kind, d), note: str(d.doc_note).trim(),
      client: docClientOf(c), items,
    });
    try {
      const doc = ExdedDocs.build(kind, docPayload(rec));
      return { unsupported: doc.unsupported || [], overflow: Boolean(doc.overflow) };
    } catch { return { unsupported: [], overflow: false }; }
  }

  // Где в документе стоят знаки, которых нет в шрифте: без этого непонятно, что исправлять
  function docGdeZnaki(c, d, items) {
    const est = (v) => ExdedDocs.unsupported(v).length > 0;
    return [
      items.some((x) => est(x.name) || est(x.note)) && 'позиции',
      Object.values(docClientOf(c)).some(est) && 'реквизиты клиента',
      est(str(d.doc_note).trim()) && 'примечание',
    ].filter(Boolean).join(', ');
  }
  // ⭐04.11.2026 (v28): любая неожиданная ошибка при создании видна человеку, а не теряется в консоли
  async function createDoc(kind, plan, planCustom) {
    try {
      await createDocShag(kind, plan, planCustom);
    } catch (e) {
      docBusy = false;
      $$('[data-act^="doc-make"]', $('#card-body')).forEach((b) => { b.disabled = false; });
      toast(`Документ не создан: ${(e && e.message) || 'неизвестная ошибка'}`, 'err', null, 10000);
    }
  }
  async function createDocShag(kind, plan, planCustom) {
    if (docBusy) return;
    const c = state.clients.get(state.openId);
    const d = currentDeal(c);
    if (!c || !d) return;
    const items = docItemsOf(d);
    if (!items.length) { toast('В сделке нет позиций с ценой', 'err'); return; }
    if (!window.ExdedDocs) { toast('Модуль документов не загрузился, обновите страницу', 'err'); return; }
    if (!store || typeof store.nextDocNo !== 'function') { toast('Номера документов выдаёт база — эта версия CRM их не умеет', 'err'); return; }
    // ⛔Реквизиты не пришли — документ не делаем и номер не тратим: пустые IBAN
    // и Steuernummer в Angebot клиенту уйти не должны.
    if (!ExdedDocs.bankOk() && !(await zagruzitRekvizity())) { toast(ExdedDocs.BANK_NET, 'err'); return; }

    // Проверяем ДО того, как взять номер: с непечатаемыми знаками документ не собираем,
    // иначе клиенту уедет строка из вопросительных знаков, а номер сгорит зря.
    const probe = docProbe(kind, c, d, items, plan, planCustom);
    if (probe.unsupported.length) {
      const znaki = probe.unsupported.slice(0, 10).join(' ') + (probe.unsupported.length > 10 ? ' …' : '');
      const gde = docGdeZnaki(c, d, items);
      toast(`Документ не создан, номер не потрачен. В документе есть знаки, которых нет в шрифте: ${znaki}.${gde ? ` Где: ${gde}.` : ''} Напишите это латиницей.`, 'err', null, 10000);
      return;
    }

    docBusy = true;
    const btns = $$('[data-act^="doc-make"]', $('#card-body'));
    btns.forEach((b) => { b.disabled = true; });
    ensureCustomerNo(c.id);
    let n = null;
    try {
      n = await store.nextDocNo(DOC_KIND[kind].prefix);
    } catch (e) {
      toast((e && e.message) || 'Номер документа не выдан, документ не создан', 'err');
    }
    docBusy = false;
    btns.forEach((b) => { b.disabled = false; });
    if (!n) return;

    const fresh = state.clients.get(c.id);
    const deal = dealOf(fresh, d.id);
    if (!fresh || !deal) return;
    const now = new Date();
    const until = new Date(now.getTime() + (kind === 'proforma' ? 7 : 30) * 86400000);
    const t = ExdedDocs.totals(items);
    const rec = normalizeDocRec({
      kind,
      no: docNo(DOC_KIND[kind].prefix, n),
      at: now.toISOString(),
      date: now.toISOString(),
      until: until.toISOString(),
      plan: kind === 'proforma' ? plan || '100' : '100',
      plan_custom: kind === 'proforma' && plan === 'custom' ? planCustom : null,
      subject: docSubject(kind, deal),
      note: str(deal.doc_note).trim(),
      client: docClientOf(fresh),
      items,
      net: t.net, vat: t.vat, total: t.total,
    });
    patchDeal(fresh.id, deal.id, { docs: [...clone(deal.docs), rec] }, { now: true });
    if (state.openId === fresh.id) renderCard();
    let made = null;
    try { made = buildDoc(rec); } catch (e) {
      toast(`${rec.no} в списке, но PDF не собрался: ${(e && e.message) || 'неизвестная ошибка'}`, 'err', null, 10000);
      return;
    }
    if (made && made.doc.overflow) { toast(`${rec.no}: ${OVERFLOW_MSG}`, 'err'); return; }
    toast(`${rec.no} готов`, '', { label: shareSupported() ? 'Отправить' : 'Скачать', fn: () => shareDoc(rec) });
  }

  function docsHTML(c, d) {
    if (!d) return '';
    const head = `<div class="cs-sec-head"><h3>Документы</h3>${d.docs.length ? `<span class="cs-count">${d.docs.length}</span>` : ''}</div>`;
    if (!window.ExdedDocs) return `<section class="cs-sec" data-part="docs">${head}<p class="hint">Модуль документов не загрузился. Обновите страницу.</p></section>`;
    const items = docItemsOf(d);
    const t = items.length ? ExdedDocs.totals(items) : null;
    const rows = d.docs.map((r) => {
      const plan = r.kind === 'proforma' && r.plan !== '100'
        ? ` · ${r.plan === 'custom' ? `${r.plan_custom} / ${100 - r.plan_custom}` : r.plan}`
        : '';
      return `<li data-doc="${esc(r.id)}">
  <b>${esc(r.no)}</b>
  <span class="doc-kind">${esc(DOC_KIND[r.kind].label)}${esc(plan)}</span>
  <time>${esc(r.date ? fmtLongDate(r.date) : '')}</time>
  <span class="doc-sum">${esc(docMoney(r.total))}</span>
  <button type="button" class="btn small" data-act="doc-share">${shareSupported() ? 'Отправить' : 'Скачать'}</button>
  <button type="button" class="icon-btn" data-act="doc-del" aria-label="Убрать ${esc(r.no)} из списка" title="Убрать из списка — сам документ и номер останутся">${ICON.unlist}</button>
</li>`;
    }).join('');
    const totalsLine = t
      ? `<p class="doc-totals">Нетто ${esc(docMoney(t.net))} · НДС 19 % ${esc(docMoney(t.vat))} · <b>Итого ${esc(docMoney(t.total))}</b></p>`
      : '<p class="hint">Добавьте в сделку позиции с ценой — из них соберётся документ.</p>';
    return `<section class="cs-sec" data-part="docs">
  ${head}
  ${totalsLine}
  <label class="f"><span>Примечание (печатается в Angebot)</span><textarea data-dbind="doc_note" rows="2" placeholder="Например: Bei der angebotenen Autel Alpha handelt es sich um Neuware…">${esc(d.doc_note)}</textarea></label>
  <div class="doc-make">
    <button type="button" class="btn" data-act="doc-make-angebot"${items.length ? '' : ' disabled'}>Angebot</button>
    <button type="button" class="btn" data-act="doc-make-proforma"${items.length ? '' : ' disabled'}>Proforma</button>
  </div>
  ${rows ? `<ul class="docs">${rows}</ul>` : ''}
  <p class="hint">Номер присваивается один раз и не меняется. Rechnung здесь не делается: счёт выписывается руками.</p>
</section>`;
  }

  // пересчитать блок документов, не трогая остальную карточку (иначе поле теряет фокус)
  function refreshDocsUI() {
    const box = $('[data-part="docs"]');
    if (!box || box.contains(document.activeElement) === false) {
      const c = state.clients.get(state.openId);
      const d = c && currentDeal(c);
      if (!box || !c || !d) return;
      const next = docsHTML(c, d);
      const wrap = document.createElement('div');
      wrap.innerHTML = next;
      const fresh = wrap.firstElementChild;
      if (fresh && fresh.innerHTML !== box.innerHTML) { box.innerHTML = fresh.innerHTML; rostPoley(box); }
    }
  }

  /* Схема оплаты для Proforma */
  let planCtx = null;
  function openPlan(clientId, dealId) {
    const c = state.clients.get(clientId);
    const d = dealOf(c, dealId);
    if (!c || !d) return;
    if (!window.ExdedDocs) { toast('Модуль документов не загрузился, обновите страницу', 'err'); return; }
    const items = docItemsOf(d);
    if (!items.length) { toast('В сделке нет позиций с ценой', 'err'); return; }
    planCtx = { clientId, dealId, key: '100', custom: 50, total: ExdedDocs.totals(items).total };
    $('#plan-sum').textContent = `${clientName(c)} · ${docMoney(planCtx.total)}`;
    $('#plan-keys').innerHTML = [...Object.values(ExdedDocs.PLANS), { key: 'custom', label: 'Своя' }]
      .map((p) => `<button type="button" data-plan="${esc(p.key)}"${p.key === '100' ? ' class="on"' : ''}>${esc(p.label)}</button>`).join('');
    $('#form-plan').elements.custom.value = '50';
    $('#plan-custom-wrap').hidden = true;
    renderPlanPreview();
    $('#dlg-plan').showModal();
    fitSheets();
  }
  function renderPlanPreview() {
    if (!planCtx) return;
    const parts = ExdedDocs.planParts(planCtx.key, planCtx.custom);
    const amounts = ExdedDocs.planAmounts(planCtx.total, parts);
    $('#plan-preview').textContent = amounts.length === 1
      ? `Один платёж ${docMoney(amounts[0].amount)}`
      : amounts.map((a, i) => `${i ? 'Остаток' : 'Аванс'} ${a.percent} % — ${docMoney(a.amount)}`).join(' · ');
  }
  function bindPlan() {
    const dlg = $('#dlg-plan');
    const f = $('#form-plan');
    $('#plan-keys').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b || !planCtx) return;
      planCtx.key = b.dataset.plan;
      $$('#plan-keys button').forEach((x) => x.classList.toggle('on', x.dataset.plan === planCtx.key));
      $('#plan-custom-wrap').hidden = planCtx.key !== 'custom';
      renderPlanPreview();
    });
    f.elements.custom.addEventListener('input', (e) => {
      if (!planCtx) return;
      planCtx.custom = Math.min(100, Math.max(1, parseInt(e.target.value, 10) || 0)) || 50;
      renderPlanPreview();
    });
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
    dlg.addEventListener('close', () => { planCtx = null; });
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!planCtx) return;
      const key = planCtx.key;
      const custom = planCtx.custom;
      dlg.close();
      createDoc('proforma', key, key === 'custom' ? custom : null);
    });
  }

  function lostHTML(c, d) {
    const back = d.lost_at ? fmtLongDate(addMonths(d.lost_at, RETURN_MONTHS).toISOString()) : '';
    return `<section class="cs-sec cs-lost">
  <div class="cs-sec-head"><h3>Почему минус</h3></div>
  <div class="chips">${LOST_REASONS.map((r) => `<button type="button" data-act="lost-reason" data-reason="${esc(r)}"${d.lost_reason === r ? ' class="on"' : ''}>${esc(r)}</button>`).join('')}</div>
  <textarea data-dbind="lost_reason" rows="2" placeholder="Своими словами" aria-label="Причина">${esc(d.lost_reason)}</textarea>
  ${back ? `<p class="hint">Вернётся в «В работе» ${esc(back)}</p>` : ''}
</section>`;
  }

  function renderCard() {
    const c = state.clients.get(state.openId);
    const body = $('#card-body');
    if (!c) { $('#dlg-card').close(); return; }
    catPick.open = false;
    const d = currentDeal(c);
    state.openDeal = d ? d.id : null;
    const scroller = $('.cs-scroll', body);
    const top = scroller ? scroller.scrollTop : 0;
    /* ⭐03.11.2026 (этап iOS). Недописанная заметка «О чём говорили сейчас» переживает перерисовку:
       раньше её стирала любая перерисовка карточки — правка с другого устройства, VIP, смена этапа.
       На iPhone: написали, нажали ✓ на клавиатуре, в эту минуту с Mac что-то сохранили — текст пропал. */
    const talkWas = body.dataset.cid === c.id ? (($('[data-talk]', body) || {}).value || '') : '';
    body.dataset.cid = c.id;
    body.innerHTML = `
<div class="cs-head">
  <button type="button" class="vip${c.vip ? ' on' : ''}" data-act="vip" aria-pressed="${c.vip}" aria-label="VIP клиент">${ICON.star}</button>
  <span class="cs-company-wrap${klassPolya(c, 'company')}"><input class="cs-company" data-bind="company" value="${esc(c.company)}" placeholder="Название компании" aria-label="Компания">${metkaIstochnika(c, 'company')}</span>
  <button type="button" class="icon-btn" data-close aria-label="Закрыть">${ICON.close}</button>
</div>
<div class="cs-status">
  <div class="seg">${STATUSES.map((s) => `<button type="button" data-act="status" data-status="${s.key}"${d && d.status === s.key ? ' class="on"' : ''}>${s.title}</button>`).join('')}</div>
  ${c.deals.length > 1 && d ? `<span class="cs-status-hint">сделка «${esc(dealTitle(d))}»</span>` : ''}
</div>
<div class="cs-scroll">
  ${d && d.status === 'lost' ? lostHTML(c, d) : ''}
  <section class="cs-sec" data-part="deals">${dealsHTML(c, d)}</section>
  <section class="cs-sec">
    <label class="f"><span>О чём говорили сейчас</span><textarea data-talk rows="3" placeholder="Коротко, что сказал клиент"></textarea></label>
    <div class="log-add"><button type="button" class="btn primary" data-act="log-add">Записать в историю</button></div>
  </section>
  <section class="cs-sec">
    <label class="f"><span>О чём договорились</span><textarea data-dbind="agreed" rows="3" placeholder="Например: отправить КП до пятницы">${esc(d ? d.agreed : '')}</textarea></label>
  </section>
  <section class="cs-sec" data-part="next">${d ? nextHTML(c, d) : ''}</section>
  <section class="cs-sec" data-part="contacts">${contactsHTML(c)}</section>
  <section class="cs-sec" data-part="about">${aboutHTML(c)}</section>
  <section class="cs-sec" data-part="billing">${billingHTML(c)}</section>
  <section class="cs-sec" data-part="log">${logHTML(c)}</section>
  ${buysHTML(c)}
  ${ordersHTML(c)}
  ${docsHTML(c, d)}
</div>
<div class="cs-foot">
  <span>Создан ${esc(fmtLongDate(c.created_at))}</span>
  <span class="grow"></span>
  <button type="button" class="btn ghost danger" data-act="delete">Удалить клиента</button>
</div>`;
    if (talkWas) $('[data-talk]', body).value = talkWas;
    const newScroller = $('.cs-scroll', body);
    if (newScroller) newScroller.scrollTop = top;
    fitSheets();
    cardRenderedJSON = JSON.stringify(c);
  }

  // пришли изменения с другого устройства, пока карточка открыта
  function syncOpenCard() {
    if (!state.openId || !$('#dlg-card').open) return;
    const c = state.clients.get(state.openId);
    if (!c) { $('#dlg-card').close(); toast('Карточку удалили на другом устройстве'); return; }
    const json = JSON.stringify(c);
    if (json === cardRenderedJSON || dirty.has(c.id)) return;
    const active = document.activeElement;
    const typing = active && $('#card-body').contains(active) && active.matches('input, textarea, select');
    if (!typing) { renderCard(); return; }
    const d = currentDeal(c) || {};
    $$('[data-bind], [data-dbind]', $('#card-body')).forEach((el) => {
      if (el === active) return;
      const dk = el.dataset.dbind;
      const key = dk || el.dataset.bind;
      const src = dk ? d : c;
      const val = key === 'amount' ? amountInput(src[key]) : (src[key] || '');
      if (el.value !== val) el.value = val;
    });
    cardRenderedJSON = json;
  }

  function updateContact(c, contactId, fn) {
    const contacts = clone(c.contacts);
    const x = contacts.find((k) => k.id === contactId);
    if (!x) return null;
    fn(x, contacts);
    return contacts;
  }

  function bindCard() {
    const dlg = $('#dlg-card');
    const body = $('#card-body');

    // список товаров: раскрывается по нажатию на поле, закрывается по Esc и по клику мимо
    body.addEventListener('focusin', (e) => {
      if (e.target.dataset && e.target.dataset.catQ !== undefined) setTimeout(() => openCatList(true), 0);
    });
    body.addEventListener('pointerdown', (e) => {
      if (e.target.closest('[data-cat-q]')) openCatList(true);
      else if (!e.target.closest('.cat-pick')) closeCatList();
    });

    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', () => {
      const id = state.openId;
      const talk = $('[data-talk]', body);
      if (id && talk && talk.value.trim()) {
        const c = state.clients.get(id);
        if (c) {
          patch(id, { log: [{ id: uid(), at: nowIso(), text: talk.value.trim() }, ...c.log], last_contact_at: nowIso() });
          toast('Разговор записан в историю');
        }
      }
      if (talk) talk.value = '';           // записано — при следующем открытии не подставлять второй раз
      if (id) flush(id);
      state.openId = null;
      state.openDeal = null;
    });

    body.addEventListener('input', (e) => {
      const c = state.clients.get(state.openId);
      if (!c) return;
      const el = e.target;
      const d = currentDeal(c);
      if (el.dataset.catQ !== undefined) { catPick.open = true; refreshCatalogUI(); return; }
      if (el.dataset.catQty !== undefined) return;
      if (el.dataset.bind) {
        const key = el.dataset.bind;
        patch(c.id, { [key]: el.value });
        // ⭐правка руками делает значение собственным: метка «дополнено» снимается
        if (key === 'company') zabytIstochnik(c.id, 'company');
        cardRenderedJSON = JSON.stringify(c);
      } else if (el.dataset.dbind && d) {
        const key = el.dataset.dbind;
        const value = key === 'amount' ? parseAmount(el.value) : el.value;
        patchDeal(c.id, d.id, { [key]: value });
        cardRenderedJSON = JSON.stringify(state.clients.get(c.id));
        if (key === 'title') {
          // подпись на таблетке должна совпадать с тем, что спросит удаление
          const fresh = dealOf(state.clients.get(c.id), d.id);
          const tab = $('.deal-tab.on .deal-name', body);
          if (tab && fresh) tab.textContent = dealTitle(fresh);
          const del = $('.deal-tab.on', body) && $('.deal-tab.on', body).parentElement.querySelector('.deal-del');
          if (del && fresh) {
            const nos = dealDocNos(fresh);
            const why = nos.length
              ? `Удалить сделку «${dealTitle(fresh)}» — выпущены документы ${nos.join(', ')}, спросим ПИН-код`
              : `Удалить сделку «${dealTitle(fresh)}»`;
            del.setAttribute('title', why);
            del.setAttribute('aria-label', why);
          }
        }
        if (key === 'lost_reason') $$('[data-act="lost-reason"]', body).forEach((b) => b.classList.toggle('on', b.dataset.reason === el.value));
      } else if (el.dataset.lbind) {
        patch(c.id, { links: { ...c.links, [el.dataset.lbind]: el.value } });
        zabytIstochnik(c.id, `links.${el.dataset.lbind}`);
        cardRenderedJSON = JSON.stringify(c);
      } else if (el.dataset.bbind) {
        patch(c.id, { billing: { ...c.billing, [el.dataset.bbind]: el.value } });
        zabytIstochnik(c.id, `billing.${el.dataset.bbind}`);
        cardRenderedJSON = JSON.stringify(c);
      } else if (el.dataset.ibind && d) {
        const itemId = el.closest('[data-item]').dataset.item;
        const items = clone(d.items);
        const it = items.find((x) => x.id === itemId);
        if (it) {
          const k = el.dataset.ibind;
          // ⚠️ количество меньше 1 не принимаем и не подменяем молча: подсвечиваем поле,
          // в расчёт идёт последнее верное значение
          if (k === 'qty' && qtyBad(el.value)) { markQty(el, true); return; }
          if (k === 'qty') markQty(el, false);
          it[k] = k === 'price' ? parseAmount(el.value) : k === 'qty' ? parseQty(el.value) : el.value;
          // вписанная цена становится опорной: в брутто, независимо от пометки
          if (k === 'price') it.base = Number.isFinite(it.price) ? (it.gross ? r2(it.price) : bruttoIzNet(it.price)) : null;
          patchDeal(c.id, d.id, { items });
          cardRenderedJSON = JSON.stringify(state.clients.get(c.id));
          const meta = el.closest('[data-item]').querySelector('.item-meta');
          if (meta) meta.innerHTML = itemMetaHTML(it);
          /* ⚠️22.09.2026. Здесь дописывалась строка «Итого …» в .items-total, хотя
             21.09 её место заняли три строки «Нетто / НДС 19 % / Брутто» (.items-sums).
             Из-за этого при вводе цены под позициями появлялись сразу два разных итога,
             а новый блок при этом не пересчитывался. Теперь обновляем именно его. */
          const foot = $('.items-foot', body);
          const svezhaya = state.clients.get(c.id).deals.find((x) => x.id === d.id) || d;
          if (foot) {
            const staryi = $('.items-total', foot);
            if (staryi) staryi.remove();
            const razmetka = itemsSumsHTML(svezhaya);
            const est = $('.items-sums', foot);
            if (!razmetka) { if (est) est.remove(); }
            else {
              const obertka = document.createElement('div');
              obertka.innerHTML = razmetka;
              const novyi = obertka.firstElementChild;
              if (est) est.replaceWith(novyi); else foot.appendChild(novyi);
            }
          }
          refreshDocsUI();
        }
      } else if (el.dataset.cbind) {
        const contactId = el.closest('[data-contact]').dataset.contact;
        const contacts = updateContact(c, contactId, (x) => { x[el.dataset.cbind] = el.value; });
        if (contacts) { patch(c.id, { contacts }); cardRenderedJSON = JSON.stringify(c); }
        if (el.dataset.cbind === 'email') {
          const bad = pochtaProverit(el.value);
          el.classList.toggle('is-check', bad);
          const m = el.closest('[data-contact]').querySelector('[data-mail-check]');
          if (m) m.hidden = !bad;
        }
      }
    });

    body.addEventListener('change', (e) => {
      const c = state.clients.get(state.openId);
      const el = e.target;
      if (!c) return;
      const d = currentDeal(c);
      if (!el.dataset.next || !d || !d.next) return;
      const dt = new Date(d.next.at);
      const date = el.dataset.next === 'date' ? el.value : dayKey(dt);
      const time = clampTime(el.dataset.next === 'time' ? el.value : timeStr(dt));
      const kind = el.dataset.next === 'kind' ? el.value : d.next.kind;
      const at = date ? dateFromKeyTime(date, time) : null;
      if (!at || Number.isNaN(at.getTime())) { renderCard(); return; }
      patchDeal(c.id, d.id, { next: { at: at.toISOString(), kind } }, { now: true });
      const fresh = state.clients.get(c.id);
      $('[data-part="next"]', body).innerHTML = nextHTML(fresh, currentDeal(fresh));
      cardRenderedJSON = JSON.stringify(fresh);
    });

    body.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && catPick.open) { e.preventDefault(); e.stopPropagation(); closeCatList(); return; }
      if (e.target.matches('[data-talk]') && e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        $('[data-act="log-add"]', body).click();
      }
      if (e.key === 'Enter' && e.target.matches('.buys li')) { e.preventDefault(); e.target.click(); }
    });

    body.addEventListener('click', (e) => {
      if (e.target.closest('[data-close]')) { dlg.close(); return; }
      const btn = e.target.closest('[data-act]');
      if (!btn) return;
      const c = state.clients.get(state.openId);
      if (!c) return;
      const d = currentDeal(c);
      const act = btn.dataset.act;

      if (act === 'istochnik') { openIstochnik(c.id, btn.dataset.put); return; }
      if (act === 'vip') { patch(c.id, { vip: !c.vip }, { now: true }); renderCard(); return; }

      if (act === 'deal-pick') {
        state.openDeal = btn.dataset.deal;
        renderCard();
        return;
      }
      if (act === 'deal-del') {
        const d2 = c.deals.find((x) => x.id === btn.dataset.deal);
        if (!d2 || c.deals.length < 2) return;
        // по сделке есть документы — спрашиваем ПИН-код, иначе обычное подтверждение
        if (dealDocNos(d2).length) openDealPwd(c.id, d2.id);
        else openDealDel(c.id, d2.id);
        return;
      }
      if (act === 'deal-add') {
        const added = addDeal(c.id, {});
        if (added) { state.openDeal = added.id; renderCard(); toast('Новая сделка'); const t = $('[data-dbind="title"]', body); if (t) t.focus(); }
        return;
      }
      if (act === 'cat-add' && d) {
        const pid = Number(btn.dataset.pid);
        const found = catalog.items.find((x) => x.id === pid);
        if (!found) return;
        const qtyEl = $('[data-cat-qty]', body);
        const qty = parseQty(qtyEl ? qtyEl.value : 1);
        const item = normalizeItem({ name: found.name, qty, list_price: found.price, price: null, gross: true, product_id: found.id, sku: found.sku });
        patchDeal(c.id, d.id, { items: [...clone(d.items), item] }, { now: true });
        if (!str(d.product).trim()) patchDeal(c.id, d.id, { product: found.name }, { now: true });
        renderCard();
        toast(`Добавлено: ${found.name}`);
        return;
      }
      if (act === 'amount-from-items' && d) {
        const s = itemsSum(d);
        if (!s) return;
        patchDeal(c.id, d.id, { amount: s }, { now: true });
        renderCard();
        toast(`Сумма сделки: ${fmtMoney(s)}`);
        return;
      }
      if (act === 'item-add' && d) {
        patchDeal(c.id, d.id, { items: [...clone(d.items), normalizeItem({ gross: true })] }, { now: true });
        renderCard();
        const rows = $$('[data-ibind="name"]', body);
        if (rows.length) rows[rows.length - 1].focus();
        return;
      }
      if (act === 'item-del' && d) {
        const row = btn.closest('[data-item]');
        patchDeal(c.id, d.id, { items: clone(d.items).filter((x) => x.id !== row.dataset.item) }, { now: true });
        renderCard();
        return;
      }

      if (act === 'doc-make-angebot') { createDoc('angebot', '100', null); return; }
      if (act === 'doc-make-proforma' && d) {
        try { openPlan(c.id, d.id); } catch (e) { toast(`Окно Proforma не открылось: ${(e && e.message) || 'неизвестная ошибка'}`, 'err', null, 10000); }
        return;
      }
      if ((act === 'doc-share' || act === 'doc-del') && d) {
        const li = btn.closest('[data-doc]');
        const rec = d.docs.find((x) => x.id === (li && li.dataset.doc));
        if (!rec) return;
        if (act === 'doc-share') { shareDoc(rec); return; }
        openDocHide(c.id, d.id, rec.id, rec.no);
        return;
      }

      if (act === 'item-vat' && d) {
        const row = btn.closest('[data-item]');
        const items = clone(d.items);
        const it = items.find((x) => x.id === row.dataset.item);
        if (!it) return;
        /* ⭐Пометка без пересчёта числа и была двойным НДС: цена с НДС начинала
           считаться ценой без НДС. Теперь у позиции есть опорная цена в брутто,
           а пометка выбирает лишь то, каким числом её показать. Итог не двигается. */
        const opora = oporaIz(it);
        it.gross = !it.gross;
        if (opora !== null) {
          it.base = opora;
          it.price = it.gross ? opora : netIzBrutto(opora);
        }
        patchDeal(c.id, d.id, { items }, { now: true });
        renderCard();
        return;
      }

      if (act === 'status') {
        const s = btn.dataset.status;
        if (!d || s === d.status) return;
        if (s === 'lost') { openLost(c.id, d.id, () => renderCard()); return; }
        setDealStatus(c.id, d.id, s);
        renderCard();
        toast(`Перенесено в «${TITLE[s]}»`);
        return;
      }

      if (act === 'lost-reason' && d) {
        patchDeal(c.id, d.id, { lost_reason: btn.dataset.reason });
        renderCard();
        return;
      }

      if (act === 'log-add') {
        const talk = $('[data-talk]', body);
        const text = talk.value.trim();
        if (!text) { talk.focus(); return; }
        talk.value = '';
        patch(c.id, { log: [{ id: uid(), at: nowIso(), text }, ...c.log], last_contact_at: nowIso() }, { now: true });
        renderCard();
        toast('Записано');
        return;
      }

      if (act === 'log-del') {
        const li = btn.closest('[data-log]');
        if (btn.dataset.confirm !== '1') { btn.dataset.confirm = '1'; btn.style.color = 'var(--red)'; btn.setAttribute('aria-label', 'Нажмите ещё раз, чтобы удалить'); return; }
        patch(c.id, { log: c.log.filter((x) => x.id !== li.dataset.log) }, { now: true });
        renderCard();
        return;
      }

      if (act === 'next-set' && d) {
        const slot = defaultSlot(Number(btn.dataset.days));
        patchDeal(c.id, d.id, { next: { at: dateFromKeyTime(slot.date, slot.time).toISOString(), kind: 'call' } }, { now: true });
        renderCard();
        return;
      }
      if (act === 'next-done' && d) {
        patchDeal(c.id, d.id, { next: null }, { now: true });
        patch(c.id, { last_contact_at: nowIso() }, { now: true });
        renderCard();
        const talk = $('[data-talk]', body);
        talk.focus();
        toast('Отмечено. Запишите, о чём говорили.');
        return;
      }
      if (act === 'next-clear' && d) { patchDeal(c.id, d.id, { next: null }, { now: true }); renderCard(); return; }
      if (act === 'next-ics' && d && d.next) { icsFile(c, d); return; }

      if (act === 'c-add') {
        const contacts = [...clone(c.contacts), { id: uid(), name: '', role: '', phone: '', email: '', dm: false, main: !c.contacts.length, channels: ['phone'], mess: { ...PUSTAYA_MESS } }];
        patch(c.id, { contacts }, { now: true });
        renderCard();
        const inputs = $$('[data-cbind="name"]', body);
        if (inputs.length) inputs[inputs.length - 1].focus();
        return;
      }
      const row = btn.closest('[data-contact]');
      if (row) {
        const contactId = row.dataset.contact;
        let contacts = null;
        if (act === 'c-main') contacts = updateContact(c, contactId, (x, all) => { const on = !x.main; all.forEach((k) => { k.main = false; }); x.main = on; });
        if (act === 'c-dm') contacts = updateContact(c, contactId, (x) => { x.dm = !x.dm; });
        if (act === 'c-mess') contacts = updateContact(c, contactId, (x) => { x.mess = { ...messOf(x), [btn.dataset.mess]: btn.dataset.val }; });
        if (act === 'c-del') {
          if (btn.dataset.confirm !== '1') { btn.dataset.confirm = '1'; btn.style.color = 'var(--red)'; btn.setAttribute('aria-label', 'Нажмите ещё раз, чтобы удалить'); return; }
          contacts = clone(c.contacts).filter((k) => k.id !== contactId);
        }
        if (contacts) { patch(c.id, { contacts }, { now: true }); renderCard(); }
        return;
      }

      if (act === 'delete') {
        if (btn.dataset.confirm !== '1') { btn.dataset.confirm = '1'; btn.textContent = 'Точно удалить? 30 дней можно вернуть'; return; }
        const id = c.id;
        state.openId = null;
        dlg.close();
        deleteClient(id);
      }
    });
  }

  /* ===================================================================
     История изменений: кто что менял. Записи уходят в отдельную таблицу
     (crm_log), а не в карточку клиента — иначе они терялись бы при слиянии
     правок с другого устройства. Пишем только изменения данных: открытие
     карточек, прокрутка и поиск в историю не попадают.
     Запись уходит ПОСЛЕ сохранения и не ждётся — карточка закрывается сразу.
     =================================================================== */
  const LOG_LIMIT = 300;
  const logBase = new Map();     // id -> состояние, уже учтённое в истории
  const logSeen = (c) => { if (c && c.id) logBase.set(c.id, JSON.stringify(c)); };
  const logForget = (id) => logBase.delete(id);

  const logActor = () => {
    const u = store && store.user;
    return str((u && (u.email || u.name)) || '').trim() || 'без входа';
  };
  const BILL_LABEL = Object.fromEntries(BILLING.map((b) => [b.key, b.label]));
  const LINK_LABEL = Object.fromEntries(LINKS.map((l) => [l.key, l.label]));
  const logVal = (v) => { const s = str(v).trim(); return s ? `«${s}»` : 'пусто'; };
  const logMoney = (n) => (Number.isFinite(n) ? fmtMoney(n) : 'пусто');
  const logShort = (s, n = 60) => { const t = str(s).replace(/\s+/g, ' ').trim(); return t.length > n ? `${t.slice(0, n - 1)}…` : t; };
  const logName = (it) => (str(it.name).trim() ? str(it.name).trim() : 'без названия');

  function logItemLines(before, after, pre, add) {
    const was = new Map((before.items || []).map((x) => [x.id, x]));
    const now = new Map((after.items || []).map((x) => [x.id, x]));
    for (const [id, it] of now) {
      const old = was.get(id);
      if (!old) {
        const p = itemPrice(it);
        add(`${pre}позиция ${logName(it)} добавлена${Number.isFinite(p) ? `, ${logMoney(p)}` : ''}`);
        continue;
      }
      if (str(old.name).trim() !== str(it.name).trim()) {
        add(str(old.name).trim()
          ? `${pre}позиция ${logVal(old.name)} → ${logVal(it.name)}`
          : `${pre}позиция названа ${logVal(it.name)}`);
      }
      const op = itemPrice(old);
      const np = itemPrice(it);
      if (op !== np) add(`${pre}цена ${logName(it)}: ${logMoney(op)} → ${logMoney(np)}`);
      if (old.qty !== it.qty) add(`${pre}количество ${logName(it)}: ${old.qty} → ${it.qty}`);
      if (old.gross !== it.gross) add(`${pre}${logName(it)}: цена теперь ${it.gross ? 'брутто, с НДС' : 'нетто, без НДС'}`);
    }
    for (const [id, it] of was) if (!now.has(id)) add(`${pre}позиция ${logName(it)} убрана`);
  }

  function logDealLines(before, after, pre, add) {
    if (before.status !== after.status) add(`${pre}статус ${TITLE[before.status]} → ${TITLE[after.status]}`);
    if (str(before.title) !== str(after.title)) add(`${pre}название сделки ${logVal(before.title)} → ${logVal(after.title)}`);
    if (str(before.product) !== str(after.product)) add(`${pre}что хочет купить: ${logVal(logShort(before.product))} → ${logVal(logShort(after.product))}`);
    if (str(before.invoice_no) !== str(after.invoice_no)) add(`${pre}счёт № ${logVal(before.invoice_no)} → ${logVal(after.invoice_no)}`);
    if (before.amount !== after.amount) add(`${pre}сумма ${logMoney(before.amount)} → ${logMoney(after.amount)}`);
    if (str(before.agreed) !== str(after.agreed)) add(`${pre}договорённость: ${logVal(logShort(after.agreed))}`);
    if (str(before.lost_reason) !== str(after.lost_reason) && str(after.lost_reason).trim()) add(`${pre}причина минуса: ${logVal(logShort(after.lost_reason))}`);
    const bn = before.next ? before.next.at : '';
    const an = after.next ? after.next.at : '';
    if (bn !== an) add(an ? `${pre}перезвонить ${fmtDateTime(an)}` : `${pre}напоминание снято`);
    logItemLines(before, after, pre, add);
    const wasDocs = new Set((before.docs || []).map((d) => d.no));
    for (const d of after.docs || []) {
      if (wasDocs.has(d.no)) continue;
      add(`${pre}выпущен ${DOC_KIND[d.kind].label} ${d.no} на ${logMoney(d.total)}`);
    }
  }

  // Человеческий список изменений: было → стало
  function changeLines(before, after) {
    const out = [];
    const add = (t) => { if (t) out.push(t); };
    if (!before) {
      add('клиент создан');
      for (const d of after.deals) {
        const items = (d.items || []).filter((x) => Number.isFinite(itemPrice(x)));
        if (items.length) add(`позиций сразу: ${items.length}`);
      }
      if (after.log.length) add(`запись в историю: ${logVal(logShort(after.log[0].text))}`);
      return out;
    }
    if (str(before.company) !== str(after.company)) add(`название ${logVal(before.company)} → ${logVal(after.company)}`);
    if (Boolean(before.vip) !== Boolean(after.vip)) add(after.vip ? 'отмечен VIP' : 'снята отметка VIP');
    if (str(before.about) !== str(after.about)) add(`заметка о клиенте: ${logVal(logShort(after.about))}`);

    for (const b of BILLING) {
      const x = str(before.billing[b.key]);
      const y = str(after.billing[b.key]);
      if (x !== y) add(`реквизиты, ${BILL_LABEL[b.key]}: ${logVal(x)} → ${logVal(y)}`);
    }
    for (const l of LINKS) {
      const x = str(before.links[l.key]);
      const y = str(after.links[l.key]);
      if (x !== y) add(`ссылка ${LINK_LABEL[l.key]}: ${logVal(x)} → ${logVal(y)}`);
    }

    const cWas = new Map(before.contacts.map((x) => [x.id, x]));
    const cNow = new Map(after.contacts.map((x) => [x.id, x]));
    for (const [id, ct] of cNow) {
      const old = cWas.get(id);
      const who = str(ct.name).trim() || str(ct.phone).trim() || 'контакт';
      if (!old) { add(`контакт ${logVal(who)} добавлен`); continue; }
      for (const [k, label] of [['name', 'имя'], ['role', 'должность'], ['phone', 'телефон'], ['email', 'почта']]) {
        if (str(old[k]) !== str(ct[k])) add(`контакт ${who}, ${label}: ${logVal(old[k])} → ${logVal(ct[k])}`);
      }
      for (const m of MESS) {
        const bylo = str(messOf(old)[m.key]);
        const stalo = str(messOf(ct)[m.key]);
        if (bylo !== stalo) add(`контакт ${who}: ${m.label} — ${MESS_SLOVO[stalo]}`);
      }
      if (Boolean(old.dm) !== Boolean(ct.dm)) add(`контакт ${who}: ${ct.dm ? 'отмечен ЛПР' : 'снята отметка ЛПР'}`);
      if (Boolean(old.main) !== Boolean(ct.main) && ct.main) add(`контакт ${who}: теперь главный`);
    }
    for (const [id, ct] of cWas) if (!cNow.has(id)) add(`контакт ${logVal(str(ct.name).trim() || str(ct.phone).trim() || 'контакт')} удалён`);

    const seenLog = new Set(before.log.map((e) => e.id));
    for (const e of after.log) if (!seenLog.has(e.id)) add(`запись в историю: ${logVal(logShort(e.text))}`);

    const seenOrders = new Set(before.orders.map((o) => o.id));
    for (const o of after.orders) if (!seenOrders.has(o.id)) add(`заказ с сайта № ${o.number} на ${logMoney(o.total)}`);

    const dWas = new Map(before.deals.map((d) => [d.id, d]));
    const dNow = new Map(after.deals.map((d) => [d.id, d]));
    const multi = after.deals.length > 1;
    for (const [id, d] of dNow) {
      const old = dWas.get(id);
      const pre = multi ? `${dealTitle(d)}: ` : '';
      if (!old) { add(`новая сделка ${logVal(dealTitle(d))}`); continue; }
      logDealLines(old, d, pre, add);
    }
    for (const [id, d] of dWas) {
      if (dNow.has(id)) continue;
      const nos = (d.docs || []).map((x) => x.no).filter(Boolean);
      add(`сделка ${logVal(dealTitle(d))} удалена${nos.length ? ` (были документы ${nos.join(', ')})` : ''}`);
    }
    return out;
  }

  // Отправка в историю: без ожидания, чтобы не задерживать сохранение
  function pushLog(client, lines, kind = 'change') {
    if (!lines || !lines.length) return;
    if (!store || typeof store.logWrite !== 'function') return;
    const at = nowIso();
    const actor = logActor();
    const rows = lines.map((text) => ({
      at, actor, kind,
      client_id: client ? client.id : null,
      client_name: client ? clientName(client) : '',
      text,
    }));
    Promise.resolve().then(() => store.logWrite(rows)).catch((e) => console.warn('история', e));
  }

  // ⚠️ prev берётся ДО сохранения: хранилище успевает прислать документ обратно
  // (живая синхронизация) и затереть точку отсчёта, пока идёт запись.
  function logSaved(snap, prev) {
    logSeen(snap);
    let lines = [];
    try { lines = changeLines(prev ? JSON.parse(prev) : null, snap); } catch (e) { console.warn('история', e); return; }
    pushLog(snap, lines);
  }

  /* Убрать документ из списка. ⚠️ Последствие неочевидное: номер остаётся занятым,
     а сделка перестаёт считаться сделкой с документами — ПИН при удалении больше
     не спросят. Поэтому спрашиваем честно и полным текстом. */
  let docHideCtx = null;
  function openDocHide(clientId, dealId, docId, no) {
    docHideCtx = { clientId, dealId, docId, no };
    $('#doc-hide-text').textContent = `Убрать ${no} из списка? Сам документ и его номер останутся занятыми, но сделка перестанет считаться сделкой с документами, и ПИН при удалении спрашиваться не будет.`;
    $('#dlg-doc-hide').showModal();
    fitSheets();
  }
  function bindDocHide() {
    const dlg = $('#dlg-doc-hide');
    if (!dlg) return;
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
    dlg.addEventListener('close', () => { docHideCtx = null; });
    $('#doc-hide-go').addEventListener('click', () => {
      if (!docHideCtx) return;
      const { clientId, dealId, docId, no } = docHideCtx;
      docHideCtx = null;
      dlg.close();
      const c = state.clients.get(clientId);
      const d = dealOf(c, dealId);
      if (!c || !d) return;
      patchDeal(clientId, dealId, { docs: clone(d.docs).filter((x) => x.id !== docId) }, { now: true });
      if (state.openId === clientId) renderCard();
      toast(`${no} убран из списка. Номер остаётся занятым.`);
    });
  }

  /* Удаление сделки: только по подтверждению, одним нажатием не удаляется */
  let dealDelCtx = null;
  function openDealDel(clientId, dealId) {
    const c = state.clients.get(clientId);
    const d = dealOf(c, dealId);
    if (!c || !d || c.deals.length < 2 || dealDocNos(d).length) return;   // с документами — другое окно
    dealDelCtx = { clientId, dealId, title: dealTitle(d) };
    $('#deal-del-text').textContent = `Удалить сделку «${dealDelCtx.title}»? Вместе с позициями и суммами. Отменить нельзя.`;
    $('#dlg-deal-del').showModal();
    fitSheets();
  }

  function removeDeal(clientId, dealId, { force = false } = {}) {
    const c = state.clients.get(clientId);
    const d = dealOf(c, dealId);
    if (!c || !d || c.deals.length < 2) return;
    if (dealDocNos(d).length && !force) return;   // сделка с документами — только через ПИН-код
    const title = dealTitle(d);
    const idx = c.deals.findIndex((x) => x.id === dealId);
    const deals = clone(c.deals).filter((x) => x.id !== dealId);
    // остаёмся на соседней сделке: следующей, а если удалили последнюю — предыдущей
    const next = deals[Math.min(idx, deals.length - 1)];
    state.openDeal = next ? next.id : null;
    patch(clientId, { deals }, { now: true });     // строка «сделка … удалена» уйдёт в историю сама
    if (state.openId === clientId) renderCard();
    scheduleRender();
    toast(`Сделка «${title}» удалена`);
  }

  function bindDealDel() {
    const dlg = $('#dlg-deal-del');
    if (!dlg) return;
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
    dlg.addEventListener('close', () => { dealDelCtx = null; });
    $('#deal-del-go').addEventListener('click', () => {
      if (!dealDelCtx) return;
      const { clientId, dealId } = dealDelCtx;
      dealDelCtx = null;
      dlg.close();
      removeDeal(clientId, dealId);
    });
  }

  /* ===================================================================
     ПИН-код на удаление сделки, по которой уже выпущены документы.
     Документы ушли клиенту, поэтому одного подтверждения мало.
     ПИН живёт в базе (общий для всех устройств и для второго менеджера),
     открытым текстом нигде не хранится: в базе bcrypt-хэш, сравнение там же.
     =================================================================== */
  const PIN_LEN = 4;
  const PWD_TRIES = 3;
  const PWD_PAUSE = 60 * 1000;
  const PWD_KEY = 'exded-crm-pwd-block';
  let pwdFails = 0;
  let pwdCtx = null;      // { mode: 'ask' | 'create' | 'change', clientId, dealId, title, docs }

  const pwdStore = () => (store && typeof store.dealPwdCheck === 'function' ? store : null);
  function pwdBlockedFor() {
    try {
      const until = Number(localStorage.getItem(PWD_KEY) || 0);
      return until > Date.now() ? until - Date.now() : 0;
    } catch { return 0; }
  }
  const pwdBlock = () => { try { localStorage.setItem(PWD_KEY, String(Date.now() + PWD_PAUSE)); } catch {} };
  const pwdUnblock = () => { try { localStorage.removeItem(PWD_KEY); } catch {} };

  function pwdShow(mode) {
    const f = $('#form-deal-pwd');
    const ask = mode === 'ask';
    const change = mode === 'change';
    $('#dpw-title').textContent = ask ? 'Удалить сделку с документами?' : (change ? 'ПИН-код для удаления сделок' : 'Задайте ПИН-код');
    $('#dpw-old-wrap').hidden = mode === 'create';
    $('#dpw-old-label').textContent = ask ? 'ПИН-код' : 'Текущий ПИН-код';
    $('#dpw-new-wrap').hidden = ask;
    $('#dpw-new2-wrap').hidden = ask;
    $('#dpw-go').textContent = change ? 'Сохранить' : 'Удалить';
    $('#dpw-go').className = change ? 'btn primary' : 'btn danger';
    $('#dpw-error').textContent = '';
    f.reset();
    pwdSyncButton();
  }

  const pinOk = (v) => new RegExp('^[0-9]{' + PIN_LEN + '}$').test(String(v || ''));

  // ⚠️ Смотрим только на ПОКАЗАННЫЕ поля. Раньше проверка ждала «старый пароль»
  // даже в режиме, где этого поля нет на экране, и кнопка не включалась никогда.
  function pwdSyncButton() {
    const f = $('#form-deal-pwd');
    const shown = (el) => el && !el.closest('label').hidden;
    const fields = [f.elements.old, f.elements.new, f.elements.new2].filter(shown);
    const err = $('#dpw-error');
    let ok = fields.length > 0 && fields.every((el) => pinOk(el.value));
    // оба новых заполнены, но разные — говорим сразу и не даём сохранить
    if (ok && shown(f.elements.new) && f.elements.new.value !== f.elements.new2.value) {
      err.textContent = 'ПИН-коды не совпали';
      ok = false;
    } else if (err.textContent === 'ПИН-коды не совпали') {
      err.textContent = '';
    }
    $('#dpw-go').disabled = !ok;
    // точки вместо цифр (сами цифры в поле прозрачные — см. .pin в app.css)
    for (const el of [f.elements.old, f.elements.new, f.elements.new2]) {
      const dots = el && el.nextElementSibling;
      if (!dots || !dots.classList.contains('pin-dots')) continue;
      dots.textContent = '●'.repeat(el.value.length);
      const cs = getComputedStyle(el);
      Object.assign(dots.style, { top: el.offsetTop + 'px', left: el.offsetLeft + 'px', height: el.offsetHeight + 'px',
        paddingLeft: (parseFloat(cs.paddingLeft) + parseFloat(cs.borderLeftWidth)) + 'px' });
    }
  }

  async function openDealPwd(clientId, dealId) {
    const c = state.clients.get(clientId);
    const d = dealOf(c, dealId);
    if (!c || !d || c.deals.length < 2) return;
    const left = pwdBlockedFor();
    if (left) { toast(`Слишком много попыток. Ещё ${Math.ceil(left / 1000)} с.`, 'err'); return; }
    if (!pwdStore()) { toast('ПИН-код удаления хранится в базе — в этой версии его нет', 'err'); return; }
    const docs = dealDocNos(d);
    let isSet = false;
    try { isSet = await store.dealPwdIsSet(); } catch (e) { toast((e && e.message) || 'ПИН-код не проверить', 'err'); return; }
    pwdCtx = { mode: isSet ? 'ask' : 'create', clientId, dealId, title: dealTitle(d), docs };
    pwdShow(pwdCtx.mode);
    $('#dpw-text').textContent = isSet
      ? `По сделке «${pwdCtx.title}» выпущены документы ${docs.join(', ')}. Они уже ушли клиенту. Удаление уберёт сделку вместе с позициями и суммами. Отменить нельзя. Введите ПИН-код.`
      : `По сделке «${pwdCtx.title}» выпущены документы ${docs.join(', ')}. ПИН-код на такие удаления ещё не задан — придумайте его сейчас, ${PIN_LEN} цифры. Отменить удаление будет нельзя.`;
    $('#dlg-deal-pwd').showModal();
    fitSheets();
  }

  async function openPwdChange() {
    if (!pwdStore()) { toast('ПИН-код удаления хранится в базе — в этой версии его нет', 'err'); return; }
    let isSet = false;
    try { isSet = await store.dealPwdIsSet(); } catch (e) { toast((e && e.message) || 'ПИН-код не проверить', 'err'); return; }
    pwdCtx = { mode: 'change', isSet };
    pwdShow('change');
    $('#dpw-old-wrap').hidden = !isSet;
    $('#dpw-text').textContent = isSet
      ? 'Этот ПИН-код спрашивают при удалении сделки, по которой выпущены Angebot или Proforma.'
      : `ПИН-код ещё не задан. Его спрашивают при удалении сделки с выпущенными документами. Ровно ${PIN_LEN} цифры.`;
    pwdSyncButton();
    $('#dlg-deal-pwd').showModal();
    fitSheets();
  }

  function bindDealPwd() {
    const dlg = $('#dlg-deal-pwd');
    const f = $('#form-deal-pwd');
    if (!dlg) return;
    f.addEventListener('input', (e) => {
      if (e.target && e.target.classList.contains('pin')) {
        const only = e.target.value.replace(/[^0-9]/g, '').slice(0, PIN_LEN);   // буквы и знаки не принимаем
        if (e.target.value !== only) e.target.value = only;
      }
      pwdSyncButton();
    });
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
    dlg.addEventListener('close', () => { pwdCtx = null; f.reset(); });

    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!pwdCtx) return;
      const err = $('#dpw-error');
      const go = $('#dpw-go');
      const oldPass = f.elements.old.value;
      const newPass = f.elements.new.value;
      const newPass2 = f.elements.new2.value;
      err.textContent = '';
      go.disabled = true;
      try {
        if (pwdCtx.mode === 'ask') {
          // ⭐03.11.2026 (этап 2). Удалить навсегда из корзины: ПИН проверяет сама база (crm_purge_client)
          const ok = pwdCtx.purgeId ? await purgeNow(pwdCtx.purgeId, oldPass) : await store.dealPwdCheck(oldPass);
          if (!ok) {
            pwdFails += 1;
            if (pwdFails >= PWD_TRIES) {
              pwdFails = 0;
              pwdBlock();
              dlg.close();
              toast('Слишком много попыток', 'err');
              return;
            }
            err.textContent = 'ПИН-код неверный';
            f.elements.old.value = '';
            f.elements.old.focus();
            return;
          }
          pwdFails = 0;
          pwdUnblock();
          const { clientId, dealId, purgeId } = pwdCtx;
          pwdCtx = null;
          dlg.close();
          if (purgeId) purgeDone(purgeId);
          else removeDeal(clientId, dealId, { force: true });
          return;
        }

        if (!pinOk(newPass)) { err.textContent = 'ПИН-код — ровно ' + PIN_LEN + ' цифры'; return; }
        if (newPass !== newPass2) { err.textContent = 'ПИН-коды не совпали'; return; }
        const saved = await store.dealPwdSet(pwdCtx.mode === 'change' && pwdCtx.isSet ? oldPass : '', newPass);
        if (!saved) { err.textContent = 'Текущий ПИН-код неверный'; return; }
        if (pwdCtx.mode === 'change') {
          pwdCtx = null;
          dlg.close();
          toast('ПИН-код сохранён');
          refreshPwdButton();
          return;
        }
        const { clientId, dealId, purgeId } = pwdCtx;
        pwdCtx = null;
        dlg.close();
        refreshPwdButton();
        if (purgeId) { if (await purgeNow(purgeId, newPass)) purgeDone(purgeId); else toast('Не удалилось', 'err'); }
        else removeDeal(clientId, dealId, { force: true });
      } catch (e2) {
        err.textContent = (e2 && e2.message) || 'Не вышло';
      } finally {
        go.disabled = false;
        pwdSyncButton();
      }
    });
  }

  /* ===================================================================
     ⭐03.11.2026 (этап 2). Корзина: удалённые клиенты 30 дней.
     «Вернуть» — обратно на доску. «Удалить навсегда» — с ПИН-кодом (тот же, что на удаление
     сделки с документами), вместе со строками истории изменений этого клиента.
     =================================================================== */
  const KORB_DAYS = 30;
  const korbStore = () => (store && typeof store.purgeClient === 'function' ? store : null);
  async function purgeNow(id, pin) {
    const n = await store.purgeClient(id, pin);
    return n !== -1;
  }
  function purgeDone(id) {
    const c = state.trash.get(id);
    state.trash.delete(id);
    logForget(id);
    renderTrash();
    toast(`«${(c && c.company) || 'Клиент'}» удалён навсегда`);
  }
  async function openPurge(id) {
    const c = state.trash.get(id);
    if (!c) return;
    const left = pwdBlockedFor();
    if (left) { toast(`Слишком много попыток. Ещё ${Math.ceil(left / 1000)} с.`, 'err'); return; }
    if (!korbStore() || !pwdStore()) { toast('Удалять навсегда умеет только версия CRM с базой', 'err'); return; }
    let isSet = false;
    try { isSet = await store.dealPwdIsSet(); } catch (e) { toast((e && e.message) || 'ПИН-код не проверить', 'err'); return; }
    const title = c.company || clientName(c);
    pwdCtx = { mode: isSet ? 'ask' : 'create', purgeId: id, title };
    pwdShow(pwdCtx.mode);
    $('#dpw-title').textContent = 'Удалить клиента навсегда?';
    $('#dpw-text').textContent = isSet
      ? `«${title}» и все его строки в истории изменений будут удалены. Вернуть будет нельзя. Введите ПИН-код.`
      : `«${title}» и все его строки в истории изменений будут удалены. ПИН-код ещё не задан — придумайте его сейчас, ${PIN_LEN} цифры. Вернуть будет нельзя.`;
    $('#dlg-deal-pwd').showModal();
    fitSheets();
  }
  const korbUntil = (c) => { const t = Date.parse(c.trashed_at || ''); return Number.isFinite(t) ? new Date(t + KORB_DAYS * 86400000) : null; };
  function renderTrash() {
    const label = $('#set-trash-label');
    if (label) label.textContent = state.trash.size ? `Корзина · ${state.trash.size}` : 'Корзина';
    const box = $('#trash-rows');
    if (!box || !$('#dlg-trash').open) return;
    const list = Array.from(state.trash.values()).sort((a, b) => cmp(b.trashed_at || '', a.trashed_at || ''));
    box.innerHTML = list.length ? list.map((c) => {
      const until = korbUntil(c);
      return `<div class="trash-row" data-id="${esc(c.id)}">
  <div class="trash-name"><b>${esc(clientName(c))}</b><span>удалён ${esc(fmtDateTime(c.trashed_at))}${until ? ` · удалится сам ${esc(shortDate(until))}` : ''}</span></div>
  <button type="button" class="btn small" data-trash="back">Вернуть</button>
  <button type="button" class="btn small ghost danger" data-trash="purge">Удалить навсегда</button>
</div>`;
    }).join('') : '<p class="hint">Корзина пуста.</p>';
  }
  function bindTrash() {
    const dlg = $('#dlg-trash');
    if (!dlg) return;
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg || e.target.closest('[data-close]')) { dlg.close(); return; }
      const b = e.target.closest('[data-trash]');
      if (!b) return;
      const id = b.closest('[data-id]').dataset.id;
      if (b.dataset.trash === 'back') restoreClient(id);
      if (b.dataset.trash === 'purge') openPurge(id);
    });
  }
  function openTrash() {
    const dlg = $('#dlg-trash');
    dlg.showModal();
    renderTrash();
    fitSheets();
  }

  /* ===================================================================
     ⭐03.11.2026 (этап 2). Календарь на iPhone/iPad/Mac: личная ссылка-подписка (webcal://).
     Ссылку база показывает ОДИН раз, при создании: хранится только её хеш. «Отозвать» —
     старая перестаёт работать сразу. Новая ссылка отзывает прежнюю этого же человека.
     =================================================================== */
  const calStore = () => (store && typeof store.calStatus === 'function' ? store : null);
  async function calRefresh() {
    const st = $('#cal-state');
    const create = $('#cal-create');
    const revoke = $('#cal-revoke');
    if (!calStore()) { st.textContent = 'Подписка работает только в версии CRM на GitHub.'; create.hidden = true; revoke.hidden = true; return; }
    st.textContent = 'Проверяю…';
    let s2 = null;
    try { s2 = await store.calStatus(); } catch (e) { st.textContent = 'Не проверить: ' + ((e && e.message) || 'нет связи'); return; }
    if (s2 && s2.active) {
      st.textContent = `Ваша ссылка создана ${fmtDateTime(s2.created_at)}${s2.last_used_at ? `, календарь забирал её ${fmtDateTime(s2.last_used_at)}` : ', календарь её ещё не забирал'}. Показать её ещё раз нельзя: если потерялась — создайте новую, старая перестанет работать.`;
      create.textContent = 'Создать новую ссылку';
      revoke.hidden = false;
    } else {
      st.textContent = 'Ссылки нет. Создайте её и подпишитесь на всех своих устройствах: звонки и встречи появятся в календаре сами и будут переноситься вместе с CRM.';
      create.textContent = 'Создать ссылку';
      revoke.hidden = true;
    }
    create.hidden = false;
  }
  function bindCal() {
    const dlg = $('#dlg-cal');
    if (!dlg) return;
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
    dlg.addEventListener('close', () => { $('#cal-new').hidden = true; $('#cal-link').value = ''; $('#cal-open').removeAttribute('href'); });
    $('#cal-create').addEventListener('click', async () => {
      const b = $('#cal-create');
      if (b.dataset.confirm !== '1' && !$('#cal-revoke').hidden) {
        b.dataset.confirm = '1'; b.textContent = 'Старая отключится. Создать?'; return;
      }
      delete b.dataset.confirm;
      b.disabled = true;
      try {
        const link = await store.calCreate();
        $('#cal-link').value = link;
        $('#cal-open').href = link;
        $('#cal-new').hidden = false;
        await calRefresh();
        $('#cal-state').textContent = 'Ссылка создана. Она показывается один раз — подпишитесь сейчас на всех своих устройствах или сохраните её.';
      } catch (e) {
        toast('Ссылка не создана: ' + ((e && e.message) || 'нет связи'), 'err');
      } finally {
        b.disabled = false;
      }
    });
    $('#cal-copy').addEventListener('click', () => copyText($('#cal-link').value, 'Ссылка скопирована'));
    $('#cal-revoke').addEventListener('click', async () => {
      const b = $('#cal-revoke');
      if (b.dataset.confirm !== '1') { b.dataset.confirm = '1'; b.textContent = 'Точно отозвать?'; return; }
      delete b.dataset.confirm;
      b.textContent = 'Отозвать ссылку';
      try {
        await store.calRevoke();
        $('#cal-new').hidden = true;
        $('#cal-link').value = '';
        toast('Ссылка отозвана. Подписку в календаре можно удалить.');
      } catch (e) { toast('Не отозвалась: ' + ((e && e.message) || 'нет связи'), 'err'); }
      calRefresh();
    });
  }
  function openCal() {
    const dlg = $('#dlg-cal');
    $('#cal-new').hidden = true;
    $('#cal-revoke').textContent = 'Отозвать ссылку';
    delete $('#cal-revoke').dataset.confirm;
    delete $('#cal-create').dataset.confirm;
    dlg.showModal();
    fitSheets();
    calRefresh();
  }

  // кнопка в настройках: «Задать», пока ПИН не задан, дальше «Изменить»
  async function refreshPwdButton() {
    const b = $('#btn-deal-pwd');
    if (!b) return;
    if (!pwdStore()) { b.textContent = 'Задать'; b.disabled = true; return; }
    try { b.textContent = (await store.dealPwdIsSet()) ? 'Изменить' : 'Задать'; } catch { b.textContent = 'Изменить'; }
  }

  /* ===================================================================
     Обновление доски: кнопка в шапке и жест «потянуть вниз» на телефоне.
     Данные перезапрашиваются из базы, доска при этом не пересобирается —
     карточки переиспользуются, мигания нет.
     =================================================================== */
  let refreshing = false;
  const catalogStale = () => !catalog.at || (Date.now() - Date.parse(catalog.at) > CAT_TTL);

  /* ⭐25.09.2026. Знак EXDED в шапке — он же кнопка «Обновить». Пока идут данные,
     он крутится; начатый оборот ВСЕГДА доигрывает до конца, а если данные ещё идут —
     начинается следующий. Сделано так: анимация бесконечная, а снимаем её не сразу,
     а на конце ближайшего круга (`animationiteration`).
     ⚠️При «уменьшении движения» не крутим вовсе — обновление видно по тому, что
     кнопка на время становится недоступной, как и раньше. */
  function krutitZnak(on) {
    const btn = $('#btn-refresh');
    const znak = btn && btn.querySelector('.brand-mark');
    if (!btn || !znak) return;
    if (on) { if (!MQ_CALM.matches) btn.classList.add('is-turn'); return; }
    if (!btn.classList.contains('is-turn')) return;
    znak.addEventListener('animationiteration', () => btn.classList.remove('is-turn'), { once: true });
  }

  async function refreshAll() {
    if (refreshing) return false;           // повторные нажатия игнорируем
    refreshing = true;
    const btn = $('#btn-refresh');
    if (btn) { krutitZnak(true); btn.disabled = true; }
    let ok = true;
    try {
      if (store && typeof store.pull === 'function') await store.pull();
      else if (store && typeof store.refresh === 'function') await store.refresh();
    } catch { ok = false; }
    try { if (!catalogBlocked() && catalogStale()) await loadCatalog({ background: true }); } catch {}
    refreshing = false;
    if (btn) { krutitZnak(false); btn.disabled = false; }
    if (!ok) toast('Не удалось обновить', 'err');   // данные на экране не трогаем
    return ok;
  }

  /* Жест: тянем вниз по доске, прокрученной в самый верх */
  const PULL_GO = 70;
  /* ⭐24.09.2026. Жест «потянуть вниз» ловится на ВСЁМ главном экране.
     Было: обработчик висел на `#board`, да ещё и требовал, чтобы палец начал
     движение внутри `.col-list` (`e.target.closest('.col-list')`). Шапка, вкладки,
     строка с суммой и пустое поле доски мимо него проходили — потянуть можно было
     только за карточки, то есть за нижнюю часть экрана. А сверху вместо обновления
     страницу просто оттягивала система и возвращала назад.
     Теперь слушаем `#app`, а список для проверки «в самом верху ли» ищем сами:
     это те `.col-list`, что сейчас на экране (на телефоне один, на планшете два). */
  function bindPull() {
    const app = $('#app');
    const dot = $('#pull');
    if (!app || !dot) return;
    let y0 = 0; let x0 = 0; let gotov = false; let on = false; let dist = 0; let spiski = [];
    // списки, которые сейчас видно; жест возможен, только если ВСЕ они в самом верху
    const vidnye = () => $$('.col-list').filter((el) => el.getClientRects().length);
    const vsePoVerhu = () => spiski.length > 0 && spiski.every((el) => el.scrollTop <= 0);

    const place = (d) => {
      if (MQ_CALM.matches) return;                 // «уменьшить движение»: кружок не показываем
      dot.classList.remove('is-back');
      dot.style.transform = `translateY(${Math.min(d * 0.6, 90) - 46}px)`;
      dot.style.opacity = String(Math.min(1, d / PULL_GO));
      dot.classList.toggle('is-ready', d >= PULL_GO);
    };
    const hide = () => {
      dot.classList.add('is-back');
      dot.classList.remove('is-ready', 'is-run');
      dot.style.transform = 'translateY(-46px)';
      dot.style.opacity = '0';
    };

    /* ⚠️Обработчик движения вешаем только на время самого жеста и снимаем сразу после.
       Постоянный неленивый (`passive: false`) слушатель на всём `#app` заставлял бы
       браузер ждать наш код перед каждой прокруткой списка — на телефоне это заметно. */
    const naDvizhenie = (e) => {
      if (!gotov || refreshing) return;
      const t = e.touches[0];
      const dy = t.clientY - y0;
      const dx = Math.abs(t.clientX - x0);
      if (!on) {
        // ⚠️ вбок — это перелистывание вкладок и перетаскивание карточек, не мешаем
        if (dy < 8 || dx > Math.abs(dy)) { if (dy < 0 || dx > 12) gotov = false; return; }
        on = true;
      }
      if (!vsePoVerhu()) { on = false; gotov = false; hide(); return; }
      dist = dy;
      // ⚠️ гасим системное «оттянуть страницу» в Safari: без этого сработают оба
      if (e.cancelable) e.preventDefault();
      place(dist);
    };
    const otpustit = () => app.removeEventListener('touchmove', naDvizhenie, { passive: false });

    app.addEventListener('touchstart', (e) => {
      otpustit();
      gotov = false; on = false; dist = 0;
      if (!MQ_PHONE.matches && !MQ_TABLET.matches) return;
      if (document.querySelector('dialog[open]')) return;      // в карточке и окнах жеста нет
      if (refreshing || e.touches.length > 1) return;
      spiski = vidnye();
      if (!vsePoVerhu()) return;                               // доска не в самом верху — обычная прокрутка
      const t = e.touches[0];
      y0 = t.clientY; x0 = t.clientX;
      gotov = true;
      app.addEventListener('touchmove', naDvizhenie, { passive: false });
    }, { passive: true });

    app.addEventListener('touchcancel', () => { otpustit(); gotov = false; on = false; hide(); }, { passive: true });

    app.addEventListener('touchend', async () => {
      otpustit();
      if (!on) { gotov = false; return; }
      on = false; gotov = false;
      if (dist < PULL_GO) { hide(); return; }
      if (!MQ_CALM.matches) { dot.classList.add('is-run'); dot.style.opacity = '1'; dot.style.transform = 'translateY(10px)'; }
      await refreshAll();
      hide();
    }, { passive: true });
  }

  /* ===================================================================
     Минус
     =================================================================== */
  let lostCtx = null;
  function openLost(id, dealId, onCancel) {
    const c = state.clients.get(id);
    const d = dealOf(c, dealId);
    if (!c || !d) return;
    lostCtx = { id, dealId, onCancel, done: false, reason: '' };
    const f = $('#form-lost');
    f.reset();
    $('#lost-company').textContent = c.deals.length > 1 ? `${clientName(c)} · ${dealTitle(d)}` : clientName(c);
    $('#lost-reasons').innerHTML = LOST_REASONS.map((r) => `<button type="button" data-reason="${esc(r)}">${esc(r)}</button>`).join('');
    $('#dlg-lost').showModal();
    fitSheets();
  }
  function bindLost() {
    const dlg = $('#dlg-lost');
    const f = $('#form-lost');
    $('#lost-reasons').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b || !lostCtx) return;
      lostCtx.reason = lostCtx.reason === b.dataset.reason ? '' : b.dataset.reason;
      $$('#lost-reasons button').forEach((x) => x.classList.toggle('on', x.dataset.reason === lostCtx.reason));
    });
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
    dlg.addEventListener('close', () => {
      if (lostCtx && !lostCtx.done && lostCtx.onCancel) lostCtx.onCancel();
      lostCtx = null;
    });
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!lostCtx) return;
      const extra = f.elements.reason.value.trim();
      const reason = [lostCtx.reason, extra].filter(Boolean).join(': ');
      if (!reason) { toast('Выберите или напишите причину', 'err'); return; }
      lostCtx.done = true;
      const id = lostCtx.id;
      const dealId = lostCtx.dealId;
      markLost(id, dealId, reason);
      dlg.close();
      if (state.openId === id) renderCard();
    });
  }

  /* Экран истории: список сверху вниз, новое первым, отбор по человеку и по клиенту */
  const logView = { rows: [], who: '', client: '' };

  function logRowHTML(r) {
    const cls = r.kind === 'delete' ? ' is-delete' : (r.text === 'клиент создан' ? ' is-new' : '');
    const who = str(r.actor).split('@')[0] || str(r.actor);
    return `<div class="log-row${cls}">
  <time class="log-when">${esc(fmtDateTime(r.at))}</time>
  <span class="log-who">${esc(who)}</span>
  <p class="log-text">${r.client_name ? `<span class="log-client">${esc(r.client_name)}</span> · ` : ''}${esc(r.text)}</p>
</div>`;
  }

  function renderLogView() {
    const box = $('#log-rows');
    if (!box) return;
    const rows = logView.rows.filter((r) => (!logView.who || r.actor === logView.who) && (!logView.client || String(r.client_id || '') === logView.client));
    if (!rows.length) {
      box.innerHTML = `<p class="hint">${logView.rows.length ? 'По этому отбору записей нет.' : 'Пока ничего не менялось.'}</p>`;
      return;
    }
    box.innerHTML = rows.map(logRowHTML).join('');
  }

  function fillLogFilters() {
    const who = $('#log-who');
    const cl = $('#log-client');
    const people = Array.from(new Set(logView.rows.map((r) => str(r.actor)).filter(Boolean))).sort();
    const clients = new Map();
    for (const r of logView.rows) if (r.client_id) clients.set(String(r.client_id), r.client_name || 'без названия');
    who.innerHTML = `<option value="">Все люди</option>${people.map((p) => `<option value="${esc(p)}"${p === logView.who ? ' selected' : ''}>${esc(p)}</option>`).join('')}`;
    cl.innerHTML = `<option value="">Все клиенты</option>${Array.from(clients).sort((a, b) => a[1].localeCompare(b[1], 'ru')).map(([id, name]) => `<option value="${esc(id)}"${id === logView.client ? ' selected' : ''}>${esc(name)}</option>`).join('')}`;
  }

  async function openLogView() {
    const dlg = $('#dlg-log');
    logView.who = '';
    logView.client = '';
    logView.rows = [];
    $('#log-rows').innerHTML = '<p class="hint">Загружаю…</p>';
    dlg.showModal();
    fitSheets();
    if (!store || typeof store.logRead !== 'function') {
      $('#log-rows').innerHTML = '<p class="hint">История ведётся в базе Supabase — в этой версии её нет.</p>';
      return;
    }
    try {
      logView.rows = await store.logRead({ limit: LOG_LIMIT });
    } catch (e) {
      $('#log-rows').innerHTML = `<p class="hint cat-off">${esc((e && e.message) || 'История не загрузилась')}</p>`;
      return;
    }
    fillLogFilters();
    renderLogView();
  }

  function bindLogView() {
    const dlg = $('#dlg-log');
    if (!dlg) return;
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
    $('#log-who').addEventListener('change', (e) => { logView.who = e.target.value; renderLogView(); });
    $('#log-client').addEventListener('change', (e) => { logView.client = e.target.value; renderLogView(); });
  }

  /* ===================================================================
     Настройки, копия
     =================================================================== */
  /* Окно «Откуда это значение»: источник, дата и — если дополнение не стало
     значением — кнопка поставить его вместо своего. */
  let istCtx = null;
  function openIstochnik(id, put) {
    const c = state.clients.get(id);
    const z = istochnikDlya(c, put);
    if (!c || !z) return;
    istCtx = { id, put };
    const dlg = $('#dlg-istochnik');
    const nazvanie = ISTOCHNIK_PODPIS[put] || put;
    $('#ist-pole').textContent = `Поле «${nazvanie}»`;
    const ssylka = (v) => { const h = linkHref(v); return h ? `<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(v)}</a>` : esc(v); };
    const kogda = (v) => (v ? fmtDateTime(v) : 'дата не записана');
    const rows = [];
    if (z.kto === 'dopolneno') {
      rows.push(`<dt>Сейчас в поле</dt><dd>${esc(znachenieDlya(c, put)) || '—'}</dd>`);
      rows.push(`<dt>Откуда</dt><dd>${ssylka(z.otkuda || 'источник не указан')}</dd>`);
      rows.push(`<dt>Когда</dt><dd>${esc(kogda(z.kogda))}</dd>`);
      rows.push('<dt>Кто вписал</dt><dd>дополнено из внешнего источника, не клиент и не вы</dd>');
    } else if (z.kto === 'klient') {
      rows.push('<dt>Кто вписал</dt><dd>клиент сам, в форме на сайте</dd>');
    }
    if (z.podskazka) {
      rows.push(`<dt>Подсказка</dt><dd>${esc(z.podskazka.znachenie)}</dd>`);
      rows.push(`<dt>Откуда подсказка</dt><dd>${ssylka(z.podskazka.otkuda)}</dd>`);
      rows.push(`<dt>Когда</dt><dd>${esc(kogda(z.podskazka.kogda))}</dd>`);
    }
    $('#ist-list').innerHTML = rows.join('');
    $('#ist-take').hidden = !z.podskazka;
    dlg.showModal();
    fitSheets();
  }
  function bindIstochnik() {
    const dlg = $('#dlg-istochnik');
    if (!dlg) return;
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
    const take = $('#ist-take');
    if (take) take.addEventListener('click', () => {
      if (!istCtx) return;
      const { id, put } = istCtx;
      dlg.close();
      if (prinyatPodskazku(id, put)) toast('Значение из подсказки поставлено');
    });
  }

  function bindSettings() {
    const dlg = $('#dlg-settings');
    const logBtn = $('#btn-log');
    if (logBtn) logBtn.addEventListener('click', () => { dlg.close(); openLogView(); });
    const pwdBtn = $('#btn-deal-pwd');
    if (pwdBtn) pwdBtn.addEventListener('click', () => { dlg.close(); openPwdChange(); });
    const trashBtn = $('#btn-trash');
    if (trashBtn) trashBtn.addEventListener('click', () => { dlg.close(); openTrash(); });
    const calBtn = $('#btn-cal');
    if (calBtn) calBtn.addEventListener('click', () => { dlg.close(); openCal(); });
    const seg = $('#theme-seg');
    if (seg) {
      setTheme(readTheme());
      seg.addEventListener('click', (e) => {
        const b = e.target.closest('button[data-theme]');
        if (b) setTheme(b.dataset.theme);
      });
    }
    /* Диагностика клавиатуры. Только на этом устройстве: в базу ничего не пишется. */
    const diagBtn = $('#btn-diag');
    const diagPodpis = () => {
      if (!diagBtn) return;
      const on = diagVkl();
      diagBtn.textContent = on ? 'Выключить' : 'Включить';
      diagBtn.setAttribute('aria-pressed', String(on));
    };
    if (diagBtn) {
      diagPodpis();
      diagBtn.addEventListener('click', () => {
        const on = !diagVkl();
        try { localStorage.setItem(DIAG_KEY, on ? '1' : '0'); } catch {}
        diagPodpis();
        diagPokazat(on);
        diagNaverh();
      });
    }

    $('#btn-settings').addEventListener('click', () => {
      refreshPwdButton();
      diagPodpis();
      $('#set-where').textContent = store.kind === 'claude'
        ? 'Клиенты хранятся в вашем аккаунте Claude и синхронизируются на всех устройствах, где вы вошли. Видите их только вы и те, кому вы дадите право редактирования.'
        : `Вы вошли как ${store.user && store.user.email ? store.user.email : ''}. Клиенты хранятся в вашей базе Supabase.`;
      $('#btn-logout').hidden = store.kind !== 'supabase';
      $('#set-logout-all').hidden = store.kind !== 'supabase';
      $('#set-cal-row').hidden = !calStore();
      renderTrash();
      dlg.showModal();
      fitSheets();
    });
    dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });

    $('#btn-export').addEventListener('click', async () => {
      flushAll();
      const data = JSON.stringify({ app: 'exded-crm', version: 3, exported_at: nowIso(), clients: Array.from(state.clients.values()) }, null, 2);
      const d = new Date();
      try {
        await store.download(`exded-crm-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.json`, data);
      } catch (err) {
        if (err && !['cancelled', 'declined'].includes(err.code)) toast(err.message || 'Не скачалось', 'err');
      }
    });

    $('#btn-import').addEventListener('click', () => $('#import-file').click());
    $('#import-file').addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (!file) return;
      let data;
      try { data = JSON.parse(await file.text()); } catch { toast('Это не файл резервной копии', 'err'); return; }
      if (!data || data.app !== 'exded-crm') { toast('Это не резервная копия EXDED CRM', 'err'); return; }
      const list = Array.isArray(data.clients) ? data.clients.map(normalize) : legacyToClients(data);
      let added = 0;
      let failed = 0;
      let deals = 0;
      let notes = 0;
      dlg.close();
      toast('Загружаю…');
      for (const raw of list) {
        if (!raw.id || state.clients.has(raw.id)) continue;
        const c = normalize(raw);
        state.clients.set(c.id, c);
        creating.add(c.id);
        try {
          await store.save(clone(c), null);
          creating.delete(c.id);
          added += 1;
          deals += c.deals.length;
          notes += c.log.length;
        } catch {
          state.clients.delete(c.id);
          creating.delete(c.id);
          failed += 1;
        }
      }
      scheduleRender();
      toast(failed
        ? `Добавлено ${added}, не удалось ${failed}`
        : `Добавлено: клиентов ${added}, сделок ${deals}, записей истории ${notes}`, failed ? 'err' : '');
    });

    /* ⭐03.11.2026 (этап 2). «Выйти» — только на этом устройстве. На всех сразу — отдельной
       кнопкой и с подтверждением: раньше «Выйти» на iPad выкидывало и iPhone, и Mac. */
    $('#btn-logout').addEventListener('click', async () => {
      dlg.close();
      flushAll();
      await store.logout('local');
      location.reload();
    });
    $('#btn-logout-all').addEventListener('click', async () => {
      if (!window.confirm('Выйти на всех устройствах? На iPhone, iPad и Mac придётся снова ввести пароль.')) return;
      dlg.close();
      flushAll();
      await store.logout('global');
      location.reload();
    });
  }

  function bindShortcuts() {
    document.addEventListener('keydown', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector('dialog[open]')) return;
      if (e.target.matches('input, textarea, select')) {
        if (e.key === 'Escape' && e.target.id === 'q') { e.target.value = ''; state.search = ''; scheduleRender(); e.target.blur(); }
        return;
      }
      if (e.code === 'KeyN') { e.preventDefault(); openNew(); }
      if (e.key === '/' || e.code === 'Slash') { e.preventDefault(); $('#q').focus(); }
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') flushAll();
      else { store.refresh(); scheduleRender(); }
    });
    window.addEventListener('pagehide', flushAll);
  }

  /* ===================================================================
     Запуск
     =================================================================== */
  /* Загрузочная шторка. Знак проявляется 400 мс, поэтому раньше 700 мс её убирать
     некрасиво — моргнёт. Потолок 3 секунды.
     ⭐Это только ускорение: сам уезд продублирован чистым CSS с задержкой 2300 мс
     (см. #boot в app.css), поэтому шторка уйдёт даже если этот код не выполнится. */
  const BOOT_MIN = 700;
  const BOOT_MAX = 3000;
  const BOOT_UHOD = 520;          // столько длится сам уход, см. #boot в app.css
  let bootUbrana = false;
  function hideBoot() {
    if (bootUbrana) return;
    const ostalos = BOOT_MIN - performance.now();
    if (ostalos > 0) { setTimeout(hideBoot, ostalos); return; }
    bootUbrana = true;
    const el = document.getElementById('boot');
    if (!el) return;
    /* ⭐24.09.2026. Два кадра перед уходом: первый отдаём браузеру, чтобы он успел
       нарисовать приложение под шторкой, во втором запускаем подъём. Без этого первые
       кадры ухода показывали ещё не отрисованную доску — это и читалось как рывок. */
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.classList.add('boot-go');
      /* ⚠️Из разметки убираем только ПОСЛЕ конца ухода: раньше — оборвали бы анимацию
         на полпути, позже — CSS-страховка на 2300 мс проиграла бы уход заново. */
      let ubrali = false;
      const ubrat = () => { if (ubrali) return; ubrali = true; el.remove(); };
      el.addEventListener('transitionend', ubrat, { once: true });
      setTimeout(ubrat, BOOT_UHOD + 120);
    }));
  }

  /* ⭐23.09.2026. Экранов ожидания при запуске должно быть РОВНО ОДИН — заставка.
     Было так: шторка `#boot` уезжала по таймеру (через секунду), а приложение к этому
     времени ещё догружалось, и из-под шторки выезжал `#gate` — знак, надпись
     «Загружаю клиентов…» на другом фоне. Получалось: белая заставка → ещё один экран
     загрузки → приложение.

     Теперь:
     • шторку убирает не таймер, а первый экран, с которым человеку и правда надо
       что-то сделать: приложение, форма входа, «Повторить» или подключение базы
       (`hideBoot()` зовётся из `startApp()`, `showLogin()`, `showRetry()`, `showSetup()`);
     • пока идёт ожидание (`form === null`), `#gate` притворяется продолжением заставки:
       тот же белый фон, ни знака, ни надписи, ни крутилки — см. `.gate.is-wait` в app.css.
       Это видно только если ожидание затянулось дольше страховочных трёх секунд. */
  function gate(message, form = null) {
    $('#app').hidden = true;
    $('#gate').hidden = false;
    $('#gate-msg').textContent = message;
    $('#form-login').hidden = form !== 'login';
    $('#form-setup').hidden = form !== 'setup';
    const povtor = $('#gate-retry');
    if (povtor) povtor.hidden = form !== 'retry';
    $('#gate').classList.toggle('is-wait', !form);
    if (form) hideBoot();
  }

  /* ⭐Экран «не вышло, но пароль тут ни при чём».
     До 21.09.2026 любая осечка связи при запуске выводила форму входа, и это выглядело
     как «приложение выкинуло из аккаунта». Теперь предлагаем повторить то же самое
     действие, а форма с паролем остаётся второй кнопкой — на случай, если вход и правда истёк. */
  let povtorFn = null;
  function showRetry(message, again) {
    povtorFn = again;
    gate(message, 'retry');
    const go = $('#gate-retry-go');
    const pwd = $('#gate-retry-login');
    if (go) go.onclick = () => { povtorFn = null; again(); };
    if (pwd) pwd.onclick = () => { showLogin(); };
  }

  function readConfig() {
    const preset = window.EXDED_CRM_CONFIG || {};
    if (preset.supabaseUrl && preset.supabaseKey) return { supabaseUrl: String(preset.supabaseUrl).trim().replace(/\/+$/, ''), supabaseKey: String(preset.supabaseKey).trim() };
    try {
      const saved = JSON.parse(localStorage.getItem(CFG_KEY) || '{}');
      if (saved.supabaseUrl && saved.supabaseKey) return saved;
    } catch {}
    return null;
  }

  /* ⭐22.09.2026. Банковские реквизиты и Steuernummer для документов больше не лежат
     в коде — репозиторий на GitHub открытый. Их отдаёт база и только вошедшему
     (crm_settings, ключ seller_bank). Тянем сразу после входа и кладём в docs.js.
     ⚠️Тихо: не вышло — приложение работает как обычно, а про реквизиты скажем
     в тот момент, когда человек нажмёт «Angebot» или «Proforma». */
  async function zagruzitRekvizity() {
    if (!window.ExdedDocs || typeof ExdedDocs.setSellerBank !== 'function') return false;
    if (ExdedDocs.bankOk()) return true;
    if (!store || typeof store.sellerBank !== 'function') return false;
    try {
      return ExdedDocs.setSellerBank(await store.sellerBank());
    } catch {
      return false;
    }
  }

  function startApp() {
    $('#gate').hidden = true;
    $('#gate').classList.remove('is-wait');
    $('#app').hidden = false;
    zagruzitRekvizity();
    if (!appStarted) {
      appStarted = true;
      bindBoard();
      bindPull();
      bindNew();
      bindCard();
      bindLost();
      bindDealDel();
      bindDocHide();
      bindDealPwd();
      bindPlan();
      bindLogView();
      bindIstochnik();
      bindMess();
      bindSettings();
      bindTrash();
      bindCal();
      bindShortcuts();
      window.addEventListener('hashchange', openFromHash);
      bindViewport();
      setInterval(() => {
        scheduleRender();
        if (state.openId) {
          const c = state.clients.get(state.openId);
          const d = c && currentDeal(c);
          const part = $('[data-part="next"] .due');
          if (part && d && d.next) part.textContent = dueInfo(d.next).label;
        }
      }, 60000);
      setInterval(checkReturns, 60 * 60 * 1000);
      loadCatalog();
      if (!catalogBlocked()) setInterval(() => loadCatalog({ background: true }), 60 * 60 * 1000);
    }
    renderBoard();
    renderAgenda();
    // ⭐Шторку убираем последней: под ней уже нарисована доска, а не пустой экран
    hideBoot();
    setTimeout(checkReturns, 1500);
    // приложение могло перезапуститься, пока владелец писал в мессенджере
    setTimeout(sprositProMess, 1200);
    openFromHash();
  }

  // ⭐03.11.2026 (этап 2). Ссылка на карточку из календаря: …/#k=<клиент>&s=<сделка>
  function openFromHash() {
    const h = new URLSearchParams(String(location.hash || '').replace(/^#/, ''));
    const id = h.get('k');
    if (!id) return;
    try { history.replaceState(null, '', location.pathname + location.search); } catch {}
    if (state.clients.has(id)) openCard(id, h.get('s'));
    else toast(state.trash.has(id) ? 'Этот клиент в корзине: настройки → «Корзина»' : 'Карточка не найдена', 'err');
  }

  async function afterLogin(user) {
    gate('Проверяю доступ…');
    let ok = false;
    try { ok = await store.allowed(); } catch (err) { showRetry('Нет связи с базой. Вход сохранён, пароль вводить не нужно. — ' + err.message, () => afterLogin(user)); return; }
    if (!ok) { await store.logout(); showLogin('У этого аккаунта нет доступа к CRM. Запустите файл базы в Supabase ещё раз.'); return; }
    store.user = user;
    gate('Загружаю клиентов…');
    try { await store.start({ onData, onStatus }); } catch (err) { showRetry('Клиенты не загрузились. Вход сохранён, пароль вводить не нужно. — ' + err.message, () => afterLogin(user)); return; }
    startApp();
  }

  function showLogin(message = '') {
    povtorFn = null;
    gate('Вход в CRM', 'login');
    $('#login-error').textContent = message;
    const f = $('#form-login');
    f.onsubmit = async (e) => {
      e.preventDefault();
      const btn = f.querySelector('button[type=submit]');
      btn.disabled = true;
      $('#login-error').textContent = '';
      try {
        const user = await store.login(f.elements.email.value.trim(), f.elements.password.value);
        f.elements.password.value = '';
        await afterLogin(user);
      } catch (err) {
        $('#login-error').textContent = err.message;
      } finally {
        btn.disabled = false;
      }
    };
  }

  function showSetup() {
    gate('Подключение к базе', 'setup');
    const f = $('#form-setup');
    f.onsubmit = (e) => {
      e.preventDefault();
      try {
        localStorage.setItem(CFG_KEY, JSON.stringify({ supabaseUrl: f.elements.url.value.trim().replace(/\/+$/, ''), supabaseKey: f.elements.key.value.trim() }));
      } catch {}
      location.reload();
    };
  }

  async function boot() {
    if (window.claude && typeof window.claude.use === 'function' && window.CrmClaudeStore) {
      gate('Загружаю клиентов…');
      const s = await window.CrmClaudeStore.open({ onData, onStatus, legacyToClients });
      if (s) { store = s; startApp(); return; }
      if (!window.CrmSupabaseStore) { gate('База не подключилась. Откройте CRM по её ссылке на claude.ai и обновите страницу.', 'msg'); return; }
    }
    if (!window.CrmSupabaseStore || !window.supabase) { gate('Не загрузились файлы приложения. Обновите страницу.', 'msg'); return; }
    const cfg = readConfig();
    if (!cfg) { showSetup(); return; }
    store = window.CrmSupabaseStore.create(cfg);
    if (!store) { showSetup(); return; }
    let user = null;
    try { user = await store.session(); } catch {}
    if (user) { afterLogin(user); return; }
    // Вход на устройстве есть, просто сейчас не открылся — пароль спрашивать не за что.
    if (typeof store.storedSession === 'function' && store.storedSession()) { vosstanovitVhod(0); return; }
    showLogin();
  }

  /* ⭐ГЛАВНОЕ ПО ЧАСТИ 1. Ключ доступа Supabase живёт час. При запуске с экрана
     «Домой» он почти всегда уже просрочен, и библиотека идёт за новым ключом по сети.
     Если в эту секунду сети нет (типично для холодного запуска на iPhone), getSession()
     возвращает «сессии нет» — хотя сам вход лежит в localStorage и цел. Раньше мы принимали
     это за выход из аккаунта и показывали форму с email и паролем. Теперь — повторяем обмен.
     ⚠️Защита не ослаблена: срок жизни ключей задаёт Supabase, его мы не трогали;
     ключи как лежали только на этом телефоне, так и лежат. */
  async function vosstanovitVhod(popytka) {
    gate('Восстанавливаю вход…');
    let r = { user: null, retry: true };
    try { r = await store.resume(); } catch {}
    if (r && r.user) { afterLogin(r.user); return; }
    if (r && !r.retry) { showLogin('Срок входа истёк, войдите ещё раз.'); return; }
    if (popytka < 2) { setTimeout(() => vosstanovitVhod(popytka + 1), 1200 * (popytka + 1)); return; }
    showRetry('Нет связи. Вход на этом устройстве сохранён — пароль вводить не нужно.', () => vosstanovitVhod(0));
  }

  /* ⭐Браузер вправе стереть данные сайта, чтобы освободить место, — вместе с ними
     ушёл бы и сохранённый вход. Установленному приложению разрешение обычно выдаётся молча.
     ⚠️Safari на iPhone этого свойства пока не знает — там строка ничего не делает, но и не мешает.
     Наружу ничего не открывает: данные как лежали на устройстве, так и лежат. */
  async function zakrepitHranilishche() {
    try {
      if (!navigator.storage || !navigator.storage.persist) return;
      if (await navigator.storage.persisted()) return;
      await navigator.storage.persist();
    } catch {}
  }

  function registerSW() {
    if (!window.EXDED_CRM_SW || !('serviceWorker' in navigator)) return;
    if (location.protocol === 'https:' || location.hostname === 'localhost') navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  // для проверок: чистые функции схемы, без данных
  Object.defineProperty(window, 'EXDED_CRM_TEST_STORE', { get: () => store, configurable: true });
  window.EXDED_CRM_TEST = { clampTime, fold, pochtaProverit, gcalUrl, state, tipNomera, pokazatMess, normalizeMess, sprositProMess, dopolnit, prinyatPodskazku, istochnikDlya, znachenieDlya, normalizeIstochniki, normalize, legacyToClients, boardDeals, activeDeal, dealTitle, normalizeDeal, loadCatalog, catalog, catalogFind, catalogBlocked, keepFocusVisible, fitSheets, renderBoardNow: renderBoard, dealDocNos, bornShort, itemsVat, refreshAll, changeLines, logSeen, readTheme, applyTheme, setTheme, docPayload, docSubject, docItemsOf, normalizeDocRec };

  /* Фирменный знак. Источник один — window.EXDED_BRAND.logo (его кладёт сборка).
     Отсюда он расходится по интерфейсу, значку вкладки и значку «На экран «Домой»»:
     внешних файлов нет, поэтому единый HTML работает и без сети. */
  function applyBrand() {
    const logo = (window.EXDED_BRAND || {}).logo;
    if (!logo) return;
    $$('[data-logo]').forEach((el) => { el.src = logo; });
    // Значок вкладки всегда берём из константы: он одинаков в обеих сборках.
    let icon = document.querySelector('link[rel="icon"]');
    if (!icon) { icon = document.createElement('link'); icon.rel = 'icon'; document.head.appendChild(icon); }
    icon.href = logo;
    /* Значок «На экран «Домой»» трогаем, только если разметка его не дала.
       ⚠️ В сборке для GitHub он прописан файлами на белом фоне: iOS не понимает
       прозрачность и из знака на прозрачном сделала бы чёрный квадрат. */
    if (!document.querySelector('link[rel="apple-touch-icon"]')) {
      const apple = document.createElement('link');
      apple.rel = 'apple-touch-icon';
      apple.href = logo;
      document.head.appendChild(apple);
    }
  }


  /* ⭐03.11.2026 (этап 2). Защита от показа CRM внутри чужого сайта (подсунутые клики).
     Только версия на GitHub: версия в claude.ai по природе живёт во фрейме.
     В рамке интерфейс не показывается и база не трогается: только текст и ссылка. */
  function vRamke() {
    if (!window.EXDED_CRM_SW) return false;
    try { return window.top !== window.self; } catch { return true; }
  }
  function pokazatRamku() {
    const url = location.href.split('#')[0];
    document.body.innerHTML = `<main class="frame-stop"><p>Откройте CRM напрямую</p><a href="${esc(url)}" target="_top" rel="noopener noreferrer">${esc(url)}</a></main>`;
  }

  function init() {
    if (vRamke()) { pokazatRamku(); return; }
    applyBrand();
    registerSW();
    zakrepitHranilishche();
    // Сеть появилась — сами повторяем то, на чём остановились, без нажатий.
    window.addEventListener('online', () => { if (povtorFn) { const f = povtorFn; povtorFn = null; f(); } });
    /* ⭐23.09.2026. Шторку больше не убирает таймер готовности `boot()`:
       `boot()` возвращается раньше, чем приложение готово (вход и первая загрузка
       клиентов идут дальше сами), и из-под шторки выезжал промежуточный экран.
       Теперь шторку убирает тот экран, который человек увидит (см. `gate()` и `startApp()`),
       а таймер остался только страховкой на случай, если не сработало ничего. */
    setTimeout(hideBoot, Math.max(0, BOOT_MAX - performance.now()));
    boot();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
